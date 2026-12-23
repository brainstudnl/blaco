/** The first letter of the first and of the last word of a name. */
export function getInitials(name: string) {
  const words = name.trim().split(/\s+/);
  const last = words.length > 1 ? words[words.length - 1] : '';

  // Array.from keeps a character made of two code units whole.
  return [words[0], last]
    .map((word) => Array.from(word)[0] ?? '')
    .join('')
    .toUpperCase();
}
