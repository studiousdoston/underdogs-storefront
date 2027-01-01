// Shows the start of an element and moves the focus there, so the keyboard and
// screen readers continue from it. The element needs tabIndex={-1}
export function showElement(
  element: HTMLElement | null,
  behavior: ScrollBehavior = "instant",
) {
  element?.focus({ preventScroll: true });
  element?.scrollIntoView({ behavior, block: "start" });
}

// The same, but the customer sees the page move
export function scrollToAndFocus(element: HTMLElement | null) {
  const isCalm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  showElement(element, isCalm ? "auto" : "smooth");
}
