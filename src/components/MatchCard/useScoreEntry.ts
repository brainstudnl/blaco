import { FocusEvent, FormEvent, useEffect, useRef, useState } from 'react';
import { isValidScore } from '@blaco/domain/standings';
import type { IMatch } from '@blaco/services/TournamentService';
import { sendJson } from '@blaco/utils/sendJson';

type TScores = [number | null, number | null];
type TInputs = [string, string];

const toInput = (score: number | null) => (score === null ? '' : `${score}`);
const toScore = (input: string) =>
  /^\d+$/.test(input) ? parseInt(input, 10) : null;

/** The score fields of one match: what is typed, what is stored and saving. */
export function useScoreEntry(
  match: IMatch,
  pointsPerMatch: number,
  onSaved: () => void,
) {
  const [stored, setStored] = useState<TScores>([match.scoreA, match.scoreB]);
  const [inputs, setInputs] = useState<TInputs>([
    toInput(match.scoreA),
    toInput(match.scoreB),
  ]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const cardRef = useRef<HTMLFormElement>(null);
  const storedRef = useRef(stored);
  storedRef.current = stored;

  // Someone else may have entered the score: follow what the server says. A
  // reload that only confirms our own save leaves newly typed numbers alone.
  useEffect(() => {
    const [a, b] = storedRef.current;
    if (match.scoreA === a && match.scoreB === b) return;

    setStored([match.scoreA, match.scoreB]);
    setInputs([toInput(match.scoreA), toInput(match.scoreB)]);
  }, [match.scoreA, match.scoreB]);

  // The button is disabled while saving and loses focus, so a failed save gives
  // it back: the next Enter tries again.
  useEffect(() => {
    if (!error || document.activeElement !== document.body) return;

    cardRef.current?.querySelector('button')?.focus({ preventScroll: true });
  }, [error]);

  const [scoreA, scoreB] = inputs.map(toScore);
  const isEmpty = inputs[0] === '' && inputs[1] === '';
  const isComplete =
    scoreA !== null &&
    scoreB !== null &&
    isValidScore(scoreA, scoreB, pointsPerMatch);
  const isChanged = scoreA !== stored[0] || scoreB !== stored[1];
  const canSave = isChanged && (isComplete || isEmpty) && !saving;

  /** Fills in the other side: both scores together make the match total. */
  function change(side: 0 | 1, value: string) {
    setError(null);
    setInputs((current) => {
      const next: TInputs = [...current];
      next[side] = value;

      const score = toScore(value);
      if (score !== null && score <= pointsPerMatch) {
        next[1 - side] = `${pointsPerMatch - score}`;
      }
      return next;
    });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSave) return;

    setSaving(true);
    setError(null);
    try {
      await sendJson(`/api/matches/${match.id}`, 'PUT', { scoreA, scoreB });
      // Stored from now on, so the button does not return while reloading.
      setStored([scoreA, scoreB]);
      focusCard();
      onSaved();
    } catch (caught) {
      setError((caught as Error).message);
    } finally {
      setSaving(false);
    }
  }

  /**
   * The button disappears after saving, so its focus moves to the card. Focus
   * that is somewhere else stays where it is.
   */
  function focusCard() {
    const card = cardRef.current;
    const focused = document.activeElement;
    const onButton = focused?.tagName === 'BUTTON' && card?.contains(focused);
    if (!card || (focused !== document.body && !onButton)) return;

    // A tap does not count as keyboard use, so the ring is asked for here.
    card.dataset.ring = 'true';
    card.focus({ preventScroll: true });
  }

  function blurCard(event: FocusEvent<HTMLFormElement>) {
    if (event.target === cardRef.current) delete event.target.dataset.ring;
  }

  return {
    inputs,
    stored,
    isEmpty,
    isChanged,
    isInvalid: !isEmpty && !isComplete,
    canSave,
    saving,
    error,
    change,
    submit,
    cardRef,
    blurCard,
  };
}
