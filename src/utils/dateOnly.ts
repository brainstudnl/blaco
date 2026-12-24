/**
 * Days without a time, written as "2026-12-23". A day has no time zone: the
 * 23rd is the 23rd for everyone, so it never passes through a local time.
 */

/** The day of a date in the user's own time zone, for a date they picked. */
export function toDateOnly(date: Date): string {
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');

  return `${date.getFullYear()}-${month}-${day}`;
}

/**
 * Reads "yyyy-mm-dd" as midnight UTC, the way the database keeps a day.
 * Returns null for anything else, also for a day that does not exist.
 */
export function parseDateOnly(text: unknown): Date | null {
  if (typeof text !== 'string') return null;

  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
  if (!match) return null;

  const [year, month, day] = match.slice(1).map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  const exists =
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day;

  return exists ? date : null;
}

/** "2026-12-23" as "23 december 2026". */
export function formatDay(dateOnly: string): string {
  return new Date(`${dateOnly}T00:00:00Z`).toLocaleDateString('nl', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
