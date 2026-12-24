import { RefObject, useEffect } from 'react';

/**
 * The submit button is disabled while saving and loses focus, so a failed save
 * gives it back: the next Enter tries again.
 */
export function useRetryFocus(
  formRef: RefObject<HTMLFormElement>,
  failed: boolean,
) {
  useEffect(() => {
    if (!failed || document.activeElement !== document.body) return;

    formRef.current
      ?.querySelector<HTMLButtonElement>('button[type="submit"]')
      ?.focus({ preventScroll: true });
  }, [formRef, failed]);
}
