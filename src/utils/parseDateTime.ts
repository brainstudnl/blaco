/**
 * Reads "dd-mm-yyyy hh:mm" in local time. Returns null for anything else,
 * also for a day that does not exist, so a typed date is never guessed.
 */
export function parseDateTime(text: string): Date | null {
  const match = /^(\d{1,2})-(\d{1,2})-(\d{4}) (\d{1,2}):(\d{2})$/.exec(
    text.trim(),
  );
  if (!match) return null;

  const [day, month, year, hours, minutes] = match.slice(1).map(Number);
  const date = new Date(year, month - 1, day, hours, minutes);
  const exists =
    date.getDate() === day &&
    date.getMonth() === month - 1 &&
    hours < 24 &&
    minutes < 60;

  return exists ? date : null;
}
