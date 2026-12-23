/** The singular word when the number is exactly 1, the plural for every other. */
export function pluralize(count: number, singular: string, plural: string) {
  return count === 1 ? singular : plural;
}

/** A number with its word, for example "1 speler" or "0 banen". */
export function formatCount(count: number, singular: string, plural: string) {
  return `${count} ${pluralize(count, singular, plural)}`;
}
