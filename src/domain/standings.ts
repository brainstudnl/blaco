/**
 * Americano standings: every player collects the points their side scored in
 * each match. Unplayed matches (no score yet) do not count.
 */

/** The limits of the total a match is played to. */
export const MIN_POINTS_PER_MATCH = 4;
export const MAX_POINTS_PER_MATCH = 99;

export interface IMatchResult {
  sideA: number[];
  sideB: number[];
  scoreA: number | null;
  scoreB: number | null;
}

export interface IStanding {
  playerId: number;
  rank: number;
  played: number;
  wins: number;
  draws: number;
  losses: number;
  pointsFor: number;
  pointsAgainst: number;
  difference: number;
  /** Points per played match, to compare players who rested more or less. */
  average: number;
}

/** What decides the order first: the points scored or the matches won. */
export type TStandingsOrder = 'POINTS' | 'WINS';

/**
 * Ranks by points scored, then wins, then point difference. With the order
 * 'WINS' it ranks by wins, then point difference, then points scored. Players
 * who are equal on all three share a rank and keep the order of `playerIds`.
 */
export function computeStandings(
  playerIds: number[],
  matches: IMatchResult[],
  order: TStandingsOrder = 'POINTS',
): IStanding[] {
  const compareStandings = order === 'WINS' ? compareByWins : compareByPoints;

  const rows = new Map<number, IStanding>(
    playerIds.map((playerId) => [
      playerId,
      {
        playerId,
        rank: 0,
        played: 0,
        wins: 0,
        draws: 0,
        losses: 0,
        pointsFor: 0,
        pointsAgainst: 0,
        difference: 0,
        average: 0,
      },
    ]),
  );

  for (const { sideA, sideB, scoreA, scoreB } of matches) {
    if (scoreA === null || scoreB === null) continue;

    const sides = [
      { players: sideA, scored: scoreA, conceded: scoreB },
      { players: sideB, scored: scoreB, conceded: scoreA },
    ];

    for (const { players, scored, conceded } of sides) {
      for (const playerId of players) {
        const row = rows.get(playerId);
        if (!row) continue;

        row.played += 1;
        row.pointsFor += scored;
        row.pointsAgainst += conceded;
        if (scored > conceded) row.wins += 1;
        else if (scored < conceded) row.losses += 1;
        else row.draws += 1;
      }
    }
  }

  const standings = [...rows.values()];
  for (const row of standings) {
    row.difference = row.pointsFor - row.pointsAgainst;
    row.average = row.played ? row.pointsFor / row.played : 0;
  }

  // Array.prototype.sort is stable, so equal players keep their input order.
  standings.sort(compareStandings);
  standings.forEach((row, index) => {
    const previous = standings[index - 1];
    row.rank =
      previous && compareStandings(previous, row) === 0
        ? previous.rank
        : index + 1;
  });

  return standings;
}

function compareByPoints(a: IStanding, b: IStanding): number {
  return (
    b.pointsFor - a.pointsFor || b.wins - a.wins || b.difference - a.difference
  );
}

function compareByWins(a: IStanding, b: IStanding): number {
  return (
    b.wins - a.wins || b.difference - a.difference || b.pointsFor - a.pointsFor
  );
}

/** A match is played to a fixed total: both scores together make that total. */
export function isValidScore(
  scoreA: number,
  scoreB: number,
  pointsPerMatch: number,
): boolean {
  return (
    Number.isInteger(scoreA) &&
    Number.isInteger(scoreB) &&
    scoreA >= 0 &&
    scoreB >= 0 &&
    scoreA + scoreB === pointsPerMatch
  );
}
