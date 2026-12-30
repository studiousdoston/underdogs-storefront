import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import Button from "@mui/joy/Button";
import { FormError } from "@/components/FormError";
import { loadKakaoPostcode } from "@/lib/kakaoPostcode";
import type { FoundAddress } from "@/lib/types/address";
import { AddressSearchBox } from "./AddressSearchBox";
import { AddressSearchHint } from "./AddressSearchHint";
import styles from "./AddressSearch.module.css";

type AddressSearchProps = {
  onSelect: (found: FoundAddress) => void;
};

type Status = "closed" | "loading" | "open" | "failed";

// "Find address" button that opens Kakao's search below it, inside the form
export function AddressSearch({ onSelect }: AddressSearchProps) {
  const [status, setStatus] = useState<Status>("closed");
  const requestRef = useRef(0); // only the latest click may open the search
  const findButtonRef = useRef<HTMLButtonElement>(null);

  async function open() {
    const request = ++requestRef.current;
    setStatus("loading");
    const next = await loadKakaoPostcode().then(
      () => "open" as const,
      () => "failed" as const,
    );
    if (request === requestRef.current) setStatus(next);
  }

  function handleClose() {
    requestRef.current++; // a script that is still loading must not open it
    // The button is disabled while open, so it must render before the focus
    flushSync(() => setStatus("closed"));
    findButtonRef.current?.focus();
  }

  function handleSelect(found: FoundAddress) {
    setStatus("closed");
    onSelect(found);
  }

  return (
    <div className={styles.search}>
      <div className={styles.buttons}>
        <Button
          ref={findButtonRef}
          size="lg"
          variant="outlined"
          loading={status === "loading"}
          disabled={status === "open"}
          onClick={open}
        >
          Find address
        </Button>
        {(status === "loading" || status === "open") && (
          <Button size="lg" variant="plain" onClick={handleClose}>
            Close
          </Button>
        )}
      </div>
      {status === "failed" && (
        <FormError message="Address search is not available right now. Please type your address." />
      )}
      {status === "open" && (
        <>
          <AddressSearchHint />
          <AddressSearchBox onSelect={handleSelect} />
        </>
      )}
    </div>
  );
}
