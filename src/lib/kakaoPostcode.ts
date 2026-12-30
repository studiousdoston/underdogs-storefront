import type { FoundAddress } from "@/lib/types/address";

// Korean address search by Kakao: free, no key.
// Guide: https://postcode.map.kakao.com/guide
const SCRIPT_URL =
  "https://t1.kakaocdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js";
const LOAD_TIMEOUT = 10_000; // ms

// The parts of Kakao's API we use
type KakaoResult = {
  zonecode: string; // 5-digit postal code
  roadAddress: string; // "" when a jibun address belongs to several roads
  jibunAddress: string;
};

type KakaoPostcodeOptions = {
  oncomplete: (result: KakaoResult) => void;
  onresize: (size: { width: number; height: number }) => void;
  width: string;
  height: string;
  minWidth: number;
};

declare global {
  interface Window {
    kakao?: {
      Postcode?: new (options: KakaoPostcodeOptions) => {
        embed: (element: HTMLElement) => void;
      };
    };
  }
}

let loading: Promise<void> | null = null; // shared, so the script loads once

//* LOADING
// Rejects when the script can't be loaded; the next call tries again
export function loadKakaoPostcode(): Promise<void> {
  if (window.kakao?.Postcode) return Promise.resolve();

  loading ??= addScript().catch((err) => {
    loading = null;
    throw err;
  });
  return loading;
}

function addScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    const fail = () => {
      clearTimeout(timer);
      script.remove();
      reject(new Error("Kakao address search could not be loaded"));
    };
    const timer = setTimeout(fail, LOAD_TIMEOUT);

    script.src = SCRIPT_URL;
    script.onerror = fail;
    script.onload = () => {
      if (!window.kakao?.Postcode) return fail();
      clearTimeout(timer);
      resolve();
    };
    document.head.append(script);
  });
}

//* SEARCH
// Shows the search inside the element; call it after loadKakaoPostcode().
// Returns a function that removes it
export function embedKakaoPostcode(
  element: HTMLElement,
  onSelect: (found: FoundAddress) => void,
): () => void {
  const Postcode = window.kakao?.Postcode;
  if (!Postcode) return () => {};
  let active = true;

  const postcode = new Postcode({
    oncomplete: (result) => {
      if (active) onSelect(toFoundAddress(result));
    },
    // As high as Kakao's content, so its logo at the bottom is never cut off
    onresize: ({ height }) => {
      if (active) element.style.height = `${height}px`;
    },
    width: "100%",
    height: "100%",
    minWidth: 0, // always fits the form; Kakao's default is 300
  });
  // Kakao's script throws if its iframe is removed right after embed(), which
  // StrictMode does in development; a cancelled timer never embeds
  const timer = setTimeout(() => postcode.embed(element));

  return () => {
    active = false;
    clearTimeout(timer);
    element.replaceChildren();
  };
}

function toFoundAddress(result: KakaoResult): FoundAddress {
  return {
    postalCode: result.zonecode,
    address: result.roadAddress || result.jibunAddress,
  };
}
