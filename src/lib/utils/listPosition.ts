// Where a list stood in the window, for each visit of the browser history.
// In sessionStorage while the page is closed or reloaded, else in memory
export type ListPosition = {
  scrollY: number;
  top: number; // of the list, seen from the top of the window
  height: number; // with the page numbers under it: they come after loading
};

const STORAGE_KEY = "underdogs_list_positions";
const MAX_POSITIONS = 50;

const positions = readPositions();
window.addEventListener("pagehide", storePositions);

// A typed address or a new tab starts at the top; refresh and Back don't
export function isPageReturning(): boolean {
  const [entry] = performance.getEntriesByType("navigation");
  const { type } = entry as PerformanceNavigationTiming;
  return type === "reload" || type === "back_forward";
}

function readPositions(): Map<string, ListPosition> {
  try {
    const saved = isPageReturning() && sessionStorage.getItem(STORAGE_KEY);
    return new Map(saved ? JSON.parse(saved) : []);
  } catch {
    return new Map();
  }
}

function storePositions() {
  try {
    const latest = [...positions].slice(-MAX_POSITIONS);
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(latest));
  } catch {
    // Without storage only a refresh forgets the place
  }
}

export function findListPosition(visit: string): ListPosition | undefined {
  return positions.get(visit);
}

// Deleted first, so the latest one is always the last
export function saveListPosition(visit: string, list: HTMLElement) {
  const { top } = list.getBoundingClientRect();
  const { bottom } = (list.parentElement ?? list).getBoundingClientRect();
  positions.delete(visit);
  positions.set(visit, {
    scrollY: window.scrollY,
    top,
    height: bottom - top,
  });
}

// Measured from the list, so a photo above it that is gone changes nothing
export function scrollToListPosition(
  { scrollY, top }: ListPosition,
  list: HTMLElement,
) {
  const moved = list.getBoundingClientRect().top - top;
  window.scrollTo({
    top: scrollY === 0 ? 0 : window.scrollY + moved,
    behavior: "instant",
  });
}
