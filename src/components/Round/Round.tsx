import classNames from 'classnames/bind';
import { MatchCard } from '@blaco/components/MatchCard';
import type { TVenue } from '@blaco/domain/venue';
import type { IRound } from '@blaco/services/TournamentService';
import styles from './Round.module.css';

const cx = classNames.bind(styles);

interface IProps {
  round: IRound;
  /** The round that is being played now. */
  isCurrent: boolean;
  pointsPerMatch: number;
  /** What the matches are played on, for the word on the sticker. */
  venue: TVenue;
  onSaved: () => void;
}

/** One round of a tournament: a card per court and who rests. */
export function Round({
  round,
  isCurrent,
  pointsPerMatch,
  venue,
  onSaved,
}: IProps) {
  return (
    <div className={cx(styles.base)}>
      <h3 className={cx(styles.heading, { current: isCurrent })}>
        Ronde {round.number}
        {isCurrent ? <span className={cx(styles.now)}>Nu</span> : null}
      </h3>
      <div className={cx(styles.matches)}>
        {round.matches.map((match) => (
          <MatchCard
            key={match.id}
            match={match}
            pointsPerMatch={pointsPerMatch}
            venue={venue}
            onSaved={onSaved}
          />
        ))}
      </div>
      {round.resting.length ? (
        <p className={cx(styles.resting)}>
          Rust:{' '}
          <span className={cx(styles.names)}>
            {round.resting.map(({ name }) => name).join(', ')}
          </span>
        </p>
      ) : null}
    </div>
  );
}
