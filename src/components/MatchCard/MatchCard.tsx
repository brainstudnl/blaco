import classNames from 'classnames/bind';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { useId } from 'react';
import { ErrorMessage } from '@blaco/components/ErrorMessage';
import { PlayerChip } from '@blaco/components/PlayerChip';
import type { IScoring } from '@blaco/domain/scoring';
import { TVenue, VENUES, capitalize } from '@blaco/domain/venue';
import type { IMatch } from '@blaco/services/TournamentService';
import { formatCount } from '@blaco/utils/formatCount';
import styles from './MatchCard.module.css';
import { SaveState } from './SaveState';
import { useScoreEntry } from './useScoreEntry';

const cx = classNames.bind(styles);

interface IProps {
  match: IMatch;
  scoring: IScoring;
  /** What the match is played on: the court is a "Baan", "Tafel" and so on. */
  venue: TVenue;
  /** Called after the score is stored, so the page can load the new standings. */
  onSaved: () => void;
}

export function MatchCard({ match, scoring, venue, onSaved }: IProps) {
  const court = `${capitalize(VENUES[venue].singular)} ${match.court}`;
  const entry = useScoreEntry(match, scoring, onSaved);
  const hintId = useId();
  const [storedA, storedB] = entry.stored;
  const isStored = storedA !== null && storedB !== null;

  const sides = [match.sideA, match.sideB].map((players, side) => ({
    players,
    names: players.map(({ name }) => name).join(' en '),
    // The winner comes from the stored score, never from what is being typed.
    won: isStored && entry.stored[side]! > entry.stored[1 - side]!,
  }));

  return (
    <form
      ref={entry.cardRef}
      className={cx(styles.base)}
      onSubmit={entry.submit}
      onBlur={entry.blurCard}
      tabIndex={-1}
      aria-label={`${court}: ${sides[0].names} tegen ${sides[1].names}`}
    >
      <div className={cx(styles.top)}>
        {/* Four colours that repeat, so a court keeps its colour. */}
        <span
          className={cx(styles.court, `court${((match.court - 1) % 4) + 1}`)}
        >
          {court}
        </span>
        <SaveState isChanged={entry.isChanged} isStored={isStored} />
      </div>

      <div className={cx(styles.sides)}>
        {([0, 1] as const).map((side) => (
          <div key={side} className={cx(styles.pair, `pair${side}`)}>
            <div className={cx(styles.names)}>
              {sides[side].players.map((player) => (
                <PlayerChip
                  key={player.id}
                  name={player.name}
                  winner={sides[side].won}
                />
              ))}
            </div>
            <InputText
              className={cx(styles.score)}
              value={entry.inputs[side]}
              onChange={(event) => entry.change(side, event.target.value)}
              inputMode="numeric"
              keyfilter="pint"
              maxLength={2}
              autoComplete="off"
              aria-label={`Punten van ${sides[side].names}`}
              aria-describedby={entry.isInvalid ? hintId : undefined}
              invalid={entry.isInvalid}
              aria-invalid={entry.isInvalid}
              data-winner={sides[side].won && !entry.isChanged}
            />
          </div>
        ))}
        <span className={cx(styles.dash)} aria-hidden>
          –
        </span>
      </div>

      {entry.isChanged ? (
        <>
          {entry.isInvalid ? (
            <div id={hintId}>
              <ErrorMessage className={cx(styles.message)} polite>
                {describeProblem(scoring, entry.inputs.includes(''))}
              </ErrorMessage>
            </div>
          ) : null}
          <div className={cx(styles.actions)}>
            <Button
              type="submit"
              label={entry.isEmpty ? 'Uitslag wissen' : 'Opslaan'}
              disabled={!entry.canSave}
              loading={entry.saving}
            />
          </div>
        </>
      ) : null}

      {entry.error ? (
        <ErrorMessage className={cx(styles.message)}>
          {entry.error}
        </ErrorMessage>
      ) : null}
    </form>
  );
}

/** What is wrong with the typed scores, and what to do about it. */
function describeProblem({ scoring, points }: IScoring, isIncomplete: boolean) {
  if (scoring === 'TOTAL') {
    return isIncomplete
      ? `Vul bij beide kanten punten in. Het totaal moet ${points} punten zijn.`
      : `Het totaal moet ${points} punten zijn. Pas de punten aan.`;
  }
  if (scoring === 'FIRST_TO') {
    return isIncomplete
      ? `Vul bij beide kanten punten in. De winnaar heeft ${formatCount(points, 'punt', 'punten')}.`
      : `De winnaar heeft ${formatCount(points, 'punt', 'punten')} en de ander minder. Pas de punten aan.`;
  }

  return 'Vul bij beide kanten punten in.';
}
