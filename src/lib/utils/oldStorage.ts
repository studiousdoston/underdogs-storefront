// Earlier versions saved the member here; nothing reads it, so it is only
// personal data left in the browser
export function removeOldMemberData() {
  try {
    localStorage.removeItem("memberData");
  } catch {
    // Storage can be blocked by the browser; the app must still start
  }
}
