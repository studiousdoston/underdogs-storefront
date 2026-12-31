// Shows the start of an element and moves the focus there, so the keyboard and
// screen readers continue from it. The element needs tabIndex={-1}
export function scrollToAndFocus(element: HTMLElement | null) {
  if (!element) return;
  const isCalm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  element.focus({ preventScroll: true });
  element.scrollIntoView({
    behavior: isCalm ? "auto" : "smooth",
    block: "start",
  });
}
