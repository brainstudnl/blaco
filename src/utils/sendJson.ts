/** Sends JSON to our own API and throws the server's message when it fails. */
export async function sendJson<T = unknown>(
  path: string,
  method: 'POST' | 'PUT',
  body: unknown,
): Promise<T> {
  const response = await fetch(path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.message ?? 'Er ging iets mis.');
  }

  return data as T;
}
