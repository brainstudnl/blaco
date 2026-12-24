import { describe, expect, test } from 'bun:test';
import { IMatchResult, computeStandings, isValidScore } from './standings';

const match = (
  sideA: number[],
  sideB: number[],
  scoreA: number | null,
  scoreB: number | null,
): IMatchResult => ({ sideA, sideB, scoreA, scoreB });

describe('computeStandings', () => {
  test('gives every player the points their side scored', () => {
    const standings = computeStandings(
      [1, 2, 3, 4],
      [match([1, 2], [3, 4], 14, 10), match([1, 3], [2, 4], 9, 15)],
    );

    expect(
      standings.map(({ playerId, pointsFor, pointsAgainst, difference }) => ({
        playerId,
        pointsFor,
        pointsAgainst,
        difference,
      })),
    ).toEqual([
      { playerId: 2, pointsFor: 29, pointsAgainst: 19, difference: 10 },
      { playerId: 4, pointsFor: 25, pointsAgainst: 23, difference: 2 },
      { playerId: 1, pointsFor: 23, pointsAgainst: 25, difference: -2 },
      { playerId: 3, pointsFor: 19, pointsAgainst: 29, difference: -10 },
    ]);
  });

  test('counts wins, draws and losses', () => {
    const standings = computeStandings(
      [1, 2, 3, 4],
      [match([1, 2], [3, 4], 14, 10), match([1, 3], [2, 4], 12, 12)],
    );
    const byPlayer = Object.fromEntries(
      standings.map(({ playerId, played, wins, draws, losses }) => [
        playerId,
        { played, wins, draws, losses },
      ]),
    );

    expect(byPlayer).toEqual({
      1: { played: 2, wins: 1, draws: 1, losses: 0 },
      2: { played: 2, wins: 1, draws: 1, losses: 0 },
      3: { played: 2, wins: 0, draws: 1, losses: 1 },
      4: { played: 2, wins: 0, draws: 1, losses: 1 },
    });
  });

  test('ignores matches without a score', () => {
    const standings = computeStandings(
      [1, 2, 3, 4],
      [match([1, 2], [3, 4], null, null)],
    );

    expect(standings.every((row) => row.played === 0)).toBe(true);
    expect(standings.map((row) => row.rank)).toEqual([1, 1, 1, 1]);
    expect(standings.map((row) => row.playerId)).toEqual([1, 2, 3, 4]);
  });

  test('breaks a tie on points by wins, then by point difference', () => {
    const standings = computeStandings(
      [1, 2, 3, 4, 5, 6, 7, 8],
      [
        // Players 1 and 2: 24 points from one win and one loss, difference 0.
        match([1, 2], [5, 6], 16, 8),
        match([1, 2], [7, 8], 8, 16),
        // Players 3 and 4: 24 points from two draws.
        match([3, 4], [5, 6], 12, 12),
        match([3, 4], [7, 8], 12, 12),
      ],
    );

    expect(standings.map((row) => row.playerId)).toEqual([
      7, 8, 1, 2, 3, 4, 5, 6,
    ]);
    expect(standings.map((row) => row.rank)).toEqual([1, 1, 3, 3, 5, 5, 7, 7]);
  });

  test('reports the average points per played match', () => {
    const [first, second] = computeStandings(
      [1, 2, 3, 4, 5],
      [match([1, 2], [3, 4], 20, 4), match([1, 5], [3, 4], 10, 14)],
    );

    expect(first).toMatchObject({ playerId: 1, played: 2, average: 15 });
    expect(second).toMatchObject({ playerId: 2, played: 1, average: 20 });
  });

  test('leaves out players who are not in the list', () => {
    const standings = computeStandings([1, 2], [match([1, 2], [3, 4], 14, 10)]);

    expect(standings.map((row) => row.playerId)).toEqual([1, 2]);
  });
});

describe('isValidScore', () => {
  test.each([
    [12, 12, 24],
    [24, 0, 24],
    [0, 24, 24],
    [17, 15, 32],
  ])('accepts %i-%i in a match to %i', (scoreA, scoreB, total) => {
    expect(isValidScore(scoreA, scoreB, total)).toBe(true);
  });

  test.each([
    [12, 11, 24],
    [13, 12, 24],
    [25, -1, 24],
    [11.5, 12.5, 24],
    [Number.NaN, 24, 24],
  ])('rejects %p-%p in a match to %i', (scoreA, scoreB, total) => {
    expect(isValidScore(scoreA, scoreB, total)).toBe(false);
  });
});

describe('computeStandings by wins', () => {
  const matches: IMatchResult[] = [
    // Player 1 wins twice with low scores; player 2 loses twice, narrowly.
    { sideA: [1], sideB: [2], scoreA: 6, scoreB: 5 },
    { sideA: [1], sideB: [3], scoreA: 6, scoreB: 5 },
    { sideA: [2], sideB: [3], scoreA: 5, scoreB: 6 },
    { sideA: [4], sideB: [2], scoreA: 0, scoreB: 6 },
  ];

  test('puts wins before points scored', () => {
    const byWins = computeStandings([1, 2, 3, 4], matches, 'WINS');
    const byPoints = computeStandings([1, 2, 3, 4], matches);

    expect(byWins.map(({ playerId }) => playerId)).toEqual([1, 2, 3, 4]);
    expect(byPoints.map(({ playerId }) => playerId)).toEqual([2, 1, 3, 4]);
  });

  test('breaks equal wins on point difference', () => {
    const standings = computeStandings([3, 2], matches, 'WINS');

    // Both won once: player 2 is +4, player 3 is 0.
    expect(standings.map(({ playerId }) => playerId)).toEqual([2, 3]);
  });
});
