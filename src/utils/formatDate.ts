/** A fixed time zone keeps the server and the browser on the same date. */
export function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString('nl', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'Europe/Amsterdam',
  });
}

export function formatTime(isoDate: string): string {
  return new Date(isoDate).toLocaleTimeString('nl', {
    timeStyle: 'short',
    timeZone: 'Europe/Amsterdam',
  });
}
