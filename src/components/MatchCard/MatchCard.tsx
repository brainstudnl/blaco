import classNames from 'classnames/bind';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import {
  Dispatch,
  FormEvent,
  SetStateAction,
  useEffect,
  useState,
} from 'react';
import { ErrorMessage } from '@blaco/components/ErrorMessage';
import { PlayerChip } from '@blaco/components/PlayerChip';
import { isValidScore } from '@blaco/domain/standings';
import type { IMatch } from '@blaco/services/TournamentService';
import { sendJson } from '@blaco/utils/sendJson';
import styles from './MatchCard.module.css';

const cx = classNames.bind(styles);

interface IProps {
  match: IMatch;
  pointsPerMatch: number;
  /** Called after the score is stored, so the page can load the new standings. */
  onSaved: () => void;
}

const toInput = (score: number | null) => (score === null ? '' : `${score}`);
const toScore = (input: string) =>
  /^\d+$/.test(input) ? parseInt(input, 10) : null;

export function MatchCard({ match, pointsPerMatch, onSaved }: IProps) {
  const [inputA, setInputA] = useState(toInput(match.scoreA));
  const [inputB, setInputB] = useState(toInput(match.scoreB));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Someone else may have entered the score: follow what the server says.
  useEffect(() => {
    setInputA(toInput(match.scoreA));
    setInputB(toInput(match.scoreB));
  }, [match.scoreA, match.scoreB]);

  const scoreA = toScore(inputA);
  const scoreB = toScore(inputB);
  const isEmpty = inputA === '' && inputB === '';
  const isComplete =
    scoreA !== null &&
    scoreB !== null &&
    isValidScore(scoreA, scoreB, pointsPerMatch);
  const isChanged = scoreA !== match.scoreA || scoreB !== match.scoreB;
  const canSave = isChanged && (isComplete || isEmpty) && !saving;
  const isPlayed = match.scoreA !== null && match.scoreB !== null;

  const namesA = match.sideA.map(({ name }) => name).join(' en ');
  const namesB = match.sideB.map(({ name }) => name).join(' en ');

  /** Fills in the other side: both scores together make the match total. */
  function handleChange(
    value: string,
    setOwn: Dispatch<SetStateAction<string>>,
    setOther: Dispatch<SetStateAction<string>>,
  ) {
    setError(null);
    setOwn(value);

    const score = toScore(value);
    if (score !== null && score <= pointsPerMatch) {
      setOther(`${pointsPerMatch - score}`);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSave) return;

    setSaving(true);
    try {
      await sendJson(`/api/matches/${match.id}`, 'PUT', { scoreA, scoreB });
      onSaved();
    } catch (caught) {
      setError((caught as Error).message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      className={cx(styles.base)}
      onSubmit={handleSubmit}
      aria-label={`Baan ${match.court}: ${namesA} tegen ${namesB}`}
    >
      <span className={cx(styles.court)}>Baan {match.court}</span>

      <div className={cx(styles.sides)}>
        <div
          className={cx(styles.side, {
            [styles.winner]: isPlayed && match.scoreA! > match.scoreB!,
          })}
        >
          {match.sideA.map((player) => (
            <PlayerChip key={player.id} name={player.name} />
          ))}
        </div>

        <div className={cx(styles.score)}>
          <InputText
            className={cx(styles.input)}
            value={inputA}
            onChange={(event) =>
              handleChange(event.target.value, setInputA, setInputB)
            }
            inputMode="numeric"
            keyfilter="pint"
            maxLength={2}
            aria-label={`Punten van ${namesA}`}
            invalid={!isEmpty && !isComplete}
          />
          <span aria-hidden="true">–</span>
          <InputText
            className={cx(styles.input)}
            value={inputB}
            onChange={(event) =>
              handleChange(event.target.value, setInputB, setInputA)
            }
            inputMode="numeric"
            keyfilter="pint"
            maxLength={2}
            aria-label={`Punten van ${namesB}`}
            invalid={!isEmpty && !isComplete}
          />
        </div>

        <div
          className={cx(styles.side, styles.sideB, {
            [styles.winner]: isPlayed && match.scoreB! > match.scoreA!,
          })}
        >
          {match.sideB.map((player) => (
            <PlayerChip key={player.id} name={player.name} />
          ))}
        </div>
      </div>

      {isChanged ? (
        <div className={cx(styles.actions)}>
          {!isEmpty && !isComplete ? (
            <span className={cx(styles.hint)}>
              Samen {pointsPerMatch} punten
            </span>
          ) : null}
          <Button
            type="submit"
            size="small"
            label={isEmpty ? 'Score wissen' : 'Opslaan'}
            disabled={!canSave}
            loading={saving}
          />
        </div>
      ) : null}

      {error ? <ErrorMessage>{error}</ErrorMessage> : null}
    </form>
  );
}
