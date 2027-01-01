// As the backend counts: without spaces at the start and the end
export function getTextLength(text: string): number {
  return text.trim().length;
}
