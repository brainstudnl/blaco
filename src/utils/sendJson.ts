const NO_CONNECTION =
  'Dat is niet gelukt: er is geen verbinding. Controleer je internet en probeer het opnieuw.';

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
    // fetch only rejects when no response came at all.
  }).catch(() => {
    throw new Error(NO_CONNECTION);
  });
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      data?.message ?? 'Dat is niet gelukt. Probeer het opnieuw.',
    );
  }

  return data as T;
}
