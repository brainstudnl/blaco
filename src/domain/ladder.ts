/**
 * The ladder: players stand on levels, with level 1 at the top. A
 * challenger plays someone higher up, and takes their place by winning.
 */

export const BOTTOM_LEVEL = 10;
export const DEFAULT_WINNING_SCORE = 10;
export const MIN_WINNING_SCORE = 1;
export const MAX_WINNING_SCORE = 99;

export interface ILadderPlayer {
  id: number;
  level: number;
}

/**
 * The players a challenger may play: those on the nearest level above that
 * has players on it. While everyone still stands on the bottom level, anyone
 * may play anyone.
 */
export function getDefenders<T extends ILadderPlayer>(
  challengerId: number | null,
  players: T[],
): T[] {
  const challenger = players.find((player) => player.id === challengerId);
  if (!challenger) return [];

  const higher = players.filter((player) => player.level < challenger.level);
  if (higher.length) {
    const nearest = Math.max(...higher.map((player) => player.level));
    return higher.filter((player) => player.level === nearest);
  }

  if (players.every((player) => player.level === BOTTOM_LEVEL)) {
    return players.filter((player) => player.id !== challenger.id);
  }

  return [];
}

/** A ladder is played to a whole number of points within the limits. */
export function isWinningScore(value: unknown): value is number {
  return (
    typeof value === 'number' &&
    Number.isInteger(value) &&
    value >= MIN_WINNING_SCORE &&
    value <= MAX_WINNING_SCORE
  );
}

/**
 * A match ends when one side reaches the winning score: the other side has
 * fewer.
 */
export function isFinishedScore(
  scoreChallenger: number,
  scoreDefender: number,
  winningScore: number,
): boolean {
  const scores = [scoreChallenger, scoreDefender];

  return (
    scores.every(
      (score) => Number.isInteger(score) && score >= 0 && score <= winningScore,
    ) &&
    Math.max(...scores) === winningScore &&
    scoreChallenger !== scoreDefender
  );
}
