/**
 * How a tournament match is scored. The sides share a fixed total (TOTAL), the
 * first side to reach a number wins (FIRST_TO), or any result counts (FREE).
 */
import { isFinishedScore } from './ladder';
import {
  MAX_POINTS_PER_MATCH,
  MIN_POINTS_PER_MATCH,
  isValidScore,
} from './standings';

export const SCORINGS = ['TOTAL', 'FIRST_TO', 'FREE'] as const;

export type TScoring = (typeof SCORINGS)[number];

export interface IScoring {
  scoring: TScoring;
  /** The total to share or the number to reach. Free scoring has none: 0. */
  points: number;
}

/** The highest score one side can have with free scoring. */
export const MAX_SCORE = 99;

export const POINT_LIMITS = {
  TOTAL: { min: MIN_POINTS_PER_MATCH, max: MAX_POINTS_PER_MATCH },
  FIRST_TO: { min: 1, max: MAX_SCORE },
  FREE: { min: 0, max: 0 },
} as const satisfies Record<TScoring, { min: number; max: number }>;

/** The ways of scoring the form offers before "set it yourself". */
export const SCORING_PRESETS: IScoring[] = [
  { scoring: 'TOTAL', points: 16 },
  { scoring: 'TOTAL', points: 24 },
  { scoring: 'TOTAL', points: 32 },
  { scoring: 'FIRST_TO', points: 6 },
  { scoring: 'FIRST_TO', points: 10 },
  { scoring: 'FIRST_TO', points: 11 },
  { scoring: 'FIRST_TO', points: 21 },
  { scoring: 'FREE', points: 0 },
];

export function isScoring(value: unknown): value is TScoring {
  return SCORINGS.includes(value as TScoring);
}

/** Whether the number of points fits the way of scoring. */
export function isScoringPoints(scoring: TScoring, points: unknown): boolean {
  const { min, max } = POINT_LIMITS[scoring];

  return (
    typeof points === 'number' &&
    Number.isInteger(points) &&
    points >= min &&
    points <= max
  );
}

/** Whether the two scores are a finished result under this scoring. */
export function isResult(
  scoreA: number,
  scoreB: number,
  { scoring, points }: IScoring,
): boolean {
  if (scoring === 'TOTAL') return isValidScore(scoreA, scoreB, points);
  if (scoring === 'FIRST_TO') return isFinishedScore(scoreA, scoreB, points);

  return [scoreA, scoreB].every(
    (score) => Number.isInteger(score) && score >= 0 && score <= MAX_SCORE,
  );
}

/**
 * Sharing a total gives every match the same points, so points decide the
 * standings. With the other ways a win is worth more than a high score.
 */
export function ranksByWins(scoring: TScoring): boolean {
  return scoring !== 'TOTAL';
}
