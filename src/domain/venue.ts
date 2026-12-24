/**
 * What the matches of a tournament are played on. The schedule calls every
 * place a court; the venue gives it the word of the sport.
 */
export const VENUES = {
  COURT: { singular: 'baan', plural: 'banen' },
  TABLE: { singular: 'tafel', plural: 'tafels' },
  FIELD: { singular: 'veld', plural: 'velden' },
  BOARD: { singular: 'bord', plural: 'borden' },
} as const;

export type TVenue = keyof typeof VENUES;

export const DEFAULT_VENUE: TVenue = 'COURT';

export function isVenue(value: unknown): value is TVenue {
  return typeof value === 'string' && Object.hasOwn(VENUES, value);
}

/** The word at the start of a label or sentence: "Baan", "Tafels". */
export function capitalize(word: string): string {
  return word.charAt(0).toUpperCase() + word.slice(1);
}
