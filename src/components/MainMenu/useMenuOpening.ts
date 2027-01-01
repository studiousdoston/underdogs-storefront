import {
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import { useLocation } from "react-router-dom";
import { useAuthModal } from "@/context/AuthModalContext";
import { useCartModal } from "@/context/CartModalContext";
import { useSearchModal } from "@/context/SearchModalContext";
import type { MenuWord } from "@/lib/types/menu";

const OPEN_DELAY = 100; // ms; a mouse that only passes by opens nothing
const CLOSE_DELAY = 250;

// The word the mouse was on when its menu was closed (Esc, a click). It opens
// again only after the mouse has left it. Kept outside the hook: a new page
// has a new header, under a mouse that did not move
let quietWord: MenuWord | null = null;

type OpenMenu = {
  word: MenuWord;
  isChange: boolean; // another menu was open just before: no animation
};

export type MenuOpening = ReturnType<typeof useMenuOpening>;

// The word this element belongs to, also inside its open menu (see MenuItem)
function findWord(target: EventTarget | null): MenuWord | null {
  if (!(target instanceof Element)) return null;
  const item = target.closest<HTMLElement>("[data-menu-word]");
  return (item?.dataset.menuWord as MenuWord | undefined) ?? null;
}

function useIsModalOpen(): boolean {
  const { isOpen } = useAuthModal();
  const { isOpenSearch } = useSearchModal();
  const { isOpenCart } = useCartModal();
  return isOpen || isOpenSearch || isOpenCart;
}

// When the menus of the header open and close: mouse, keyboard and touch
export function useMenuOpening() {
  const [openMenu, setOpenMenu] = useState<OpenMenu | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const hoveredWord = useRef<MenuWord | null>(null);
  const lastInput = useRef("keyboard"); // or "mouse", "touch", "pen"

  const isModalOpen = useIsModalOpen();
  const { key } = useLocation();
  const moment = `${key} ${isModalOpen}`;
  const [shownMoment, setShownMoment] = useState(moment);

  // Another page, or the search, cart or account menu opened
  if (moment !== shownMoment) {
    setShownMoment(moment);
    setOpenMenu(null);
  }

  function stopWaiting() {
    window.clearTimeout(timer.current);
    if (hoveredWord.current) quietWord = hoveredWord.current;
  }

  function close() {
    stopWaiting();
    setOpenMenu(null);
  }

  function open(word: MenuWord) {
    window.clearTimeout(timer.current);
    if (isModalOpen) return;
    setOpenMenu((current) => ({ word, isChange: current !== null }));
  }

  function toggle(word: MenuWord) {
    if (openMenu?.word === word) close();
    else open(word);
  }

  // The mouse is on this word or in its menu; null = on neither
  const pointAt = useEffectEvent((word: MenuWord | null) => {
    if (word !== quietWord) quietWord = null;
    if (word === hoveredWord.current) return;
    hoveredWord.current = word;
    window.clearTimeout(timer.current);

    if (!word) {
      timer.current = window.setTimeout(() => setOpenMenu(null), CLOSE_DELAY);
    } else if (openMenu) {
      open(word);
    } else if (word !== quietWord) {
      timer.current = window.setTimeout(() => open(word), OPEN_DELAY);
    }
  });

  const handlePointerDown = useEffectEvent((event: PointerEvent) => {
    lastInput.current = event.pointerType;
    if (!findWord(event.target)) close();
  });

  const handleKeyDown = useEffectEvent((event: KeyboardEvent) => {
    lastInput.current = "keyboard";
    if (event.key !== "Escape") return;
    if (openMenu && findWord(document.activeElement) === openMenu.word) {
      document
        .querySelector<HTMLElement>(
          `[data-menu-word="${openMenu.word}"] [aria-expanded]`,
        )
        ?.focus();
    }
    close();
  });

  // Tab left the open menu, maybe even the page (no relatedTarget)
  const handleFocusOut = useEffectEvent((event: FocusEvent) => {
    if (!openMenu || lastInput.current !== "keyboard") return;
    const wasInside = findWord(event.target) === openMenu.word;
    const isInside = findWord(event.relatedTarget) === openMenu.word;
    if (wasInside && !isInside) close();
  });

  // Heard on the whole document, because the browser sends no "leave" from an
  // open menu that disappears under the mouse
  useEffect(() => {
    const controller = new AbortController();
    const options = { signal: controller.signal };
    const root = document.documentElement;

    document.addEventListener(
      "pointerover",
      (event) => {
        if (event.pointerType !== "touch") pointAt(findWord(event.target));
      },
      options,
    );
    root.addEventListener("pointerleave", () => pointAt(null), options);
    document.addEventListener("pointerdown", handlePointerDown, options);
    document.addEventListener("keydown", handleKeyDown, options);
    document.addEventListener("focusout", handleFocusOut, options);
    return () => controller.abort();
  }, []);

  // A menu that was about to open must not open on the next page
  useEffect(() => stopWaiting, [moment]);

  return {
    openMenu,
    close,
    // Men, Women, Accessories: a tap opens the menu, anything else the page
    clickLink: (word: MenuWord, event: MouseEvent) => {
      if (lastInput.current !== "touch") return close();
      event.preventDefault();
      toggle(word);
    },
    // The mouse has already opened the menu, so its click never closes it
    clickButton: (word: MenuWord) => {
      if (lastInput.current === "mouse") open(word);
      else toggle(word);
    },
  };
}
