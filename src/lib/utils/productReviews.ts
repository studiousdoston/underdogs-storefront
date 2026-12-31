// 5 -> "5.0", so every average has one decimal
export function formatAverage(average: number): string {
  return average.toFixed(1);
}

export function formatReviewCount(count: number): string {
  return count === 1 ? "1 review" : `${count} reviews`;
}

// "Height: 175 cm · Weight: 70 kg"; null when the customer gave neither
export function formatBodySize(height?: number, weight?: number): string | null {
  const parts = [
    height && `Height: ${height} cm`,
    weight && `Weight: ${weight} kg`,
  ].filter(Boolean);
  return parts.length > 0 ? parts.join(" · ") : null;
}
