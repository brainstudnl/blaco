import { describe, expect, test } from 'bun:test';
import {
  IScheduledRound,
  createRandom,
  defaultRoundCount,
  generateSchedule,
  maxCourts,
} from './americano';

const players = (count: number) =>
  Array.from({ length: count }, (_, index) => index + 1);

function countPairs(
  rounds: IScheduledRound[],
  pairsOf: (_match: IScheduledRound['matches'][number]) => number[][],
) {
  const counts = new Map<string, number>();
  for (const round of rounds) {
    for (const match of round.matches) {
      for (const [a, b] of pairsOf(match)) {
        const key = a < b ? `${a}-${b}` : `${b}-${a}`;
        counts.set(key, (counts.get(key) ?? 0) + 1);
      }
    }
  }
  return counts;
}

const partnerCounts = (rounds: IScheduledRound[]) =>
  countPairs(rounds, ({ sideA, sideB }) => [sideA, sideB]);

const opponentCounts = (rounds: IScheduledRound[]) =>
  countPairs(rounds, ({ sideA, sideB }) =>
    sideA.flatMap((a) => sideB.map((b) => [a, b])),
  );

function matchesPlayed(rounds: IScheduledRound[], playerId: number) {
  return rounds
    .flatMap((round) => round.matches)
    .filter(({ sideA, sideB }) => [...sideA, ...sideB].includes(playerId))
    .length;
}

describe('generateSchedule', () => {
  test.each([
    [4, 1, 3],
    [5, 1, 5],
    [6, 1, 6],
    [7, 1, 7],
    [8, 2, 7],
    [8, 1, 8],
    [10, 2, 10],
    [12, 3, 11],
    [16, 4, 15],
    [17, 4, 17],
  ])(
    'seats every one of %i players exactly once per round on %i court(s)',
    (playerCount, courts, roundCount) => {
      const ids = players(playerCount);
      const rounds = generateSchedule(ids, courts, roundCount, createRandom(1));

      expect(rounds).toHaveLength(roundCount);
      rounds.forEach((round, index) => {
        expect(round.number).toBe(index + 1);
        expect(round.matches).toHaveLength(courts);
        expect(round.matches.map((match) => match.court)).toEqual(
          Array.from({ length: courts }, (_, court) => court + 1),
        );

        const seated = round.matches.flatMap((match) => [
          ...match.sideA,
          ...match.sideB,
        ]);
        expect([...seated, ...round.resting].sort((a, b) => a - b)).toEqual(
          ids,
        );
      });
    },
  );

  test('lets 4 players partner with each other exactly once in 3 rounds', () => {
    const rounds = generateSchedule(players(4), 1, 3, createRandom(7));

    expect([...partnerCounts(rounds).values()]).toEqual([1, 1, 1, 1, 1, 1]);
  });

  test.each([
    [8, 2],
    [12, 3],
    [16, 4],
  ])(
    'gives %i players a new partner every round on %i courts',
    (playerCount, courts) => {
      for (const seed of [1, 2, 3, 4, 5]) {
        const rounds = generateSchedule(
          players(playerCount),
          courts,
          playerCount - 1,
          createRandom(seed),
        );

        expect(Math.max(...partnerCounts(rounds).values())).toBe(1);
      }
    },
  );

  test('spreads opponents: 8 players meet each other 1 to 3 times in 7 rounds', () => {
    const rounds = generateSchedule(players(8), 2, 7, createRandom(3));
    const counts = [...opponentCounts(rounds).values()];

    // 7 rounds give every player 14 opponent slots for 7 others: 2 on average.
    expect(counts).toHaveLength(28);
    expect(Math.min(...counts)).toBeGreaterThanOrEqual(1);
    expect(Math.max(...counts)).toBeLessThanOrEqual(3);
  });

  test.each([
    [5, 1],
    [6, 1],
    [7, 1],
    [9, 2],
    [10, 2],
    [8, 1],
  ])(
    'lets %i players on %i court(s) play equally often over the default rounds',
    (playerCount, courts) => {
      const ids = players(playerCount);
      const roundCount = defaultRoundCount(playerCount, courts);
      const rounds = generateSchedule(ids, courts, roundCount, createRandom(2));
      const played = ids.map((id) => matchesPlayed(rounds, id));

      expect(new Set(played).size).toBe(1);
    },
  );

  test('never lets the number of played matches differ by more than one', () => {
    const ids = players(7);
    const rounds = generateSchedule(ids, 1, 4, createRandom(5));
    const played = ids.map((id) => matchesPlayed(rounds, id));

    expect(Math.max(...played) - Math.min(...played)).toBeLessThanOrEqual(1);
  });

  test('returns the same schedule for the same seed', () => {
    const first = generateSchedule(players(9), 2, 9, createRandom(42));
    const second = generateSchedule(players(9), 2, 9, createRandom(42));

    expect(first).toEqual(second);
  });

  test('keeps the given player ids', () => {
    const ids = [11, 42, 7, 300];
    const [round] = generateSchedule(ids, 1, 1, createRandom(1));
    const [match] = round.matches;

    expect([...match.sideA, ...match.sideB].sort((a, b) => a - b)).toEqual([
      7, 11, 42, 300,
    ]);
  });

  test.each([
    ['fewer than 4 players', [1, 2, 3], 1, 3],
    ['a player listed twice', [1, 2, 3, 3], 1, 3],
    ['more courts than the players fill', players(7), 2, 3],
    ['no courts', players(8), 0, 3],
    ['no rounds', players(8), 2, 0],
    ['a fraction of a round', players(8), 2, 1.5],
    ['more than 40 rounds', players(8), 2, 41],
    ['more than 40 players', players(41), 2, 3],
  ])('rejects %s', (_label, ids, courts, roundCount) => {
    expect(() => generateSchedule(ids, courts, roundCount)).toThrow(RangeError);
  });
});

describe('defaultRoundCount', () => {
  test.each([
    [4, 1, 3],
    [8, 2, 7],
    [16, 4, 15],
    [5, 1, 5],
    [6, 1, 6],
    [7, 1, 7],
    [9, 2, 9],
    [10, 2, 10],
    [8, 1, 8],
  ])(
    '%i players on %i court(s) play %i rounds',
    (playerCount, courts, expected) => {
      expect(defaultRoundCount(playerCount, courts)).toBe(expected);
    },
  );
});

describe('maxCourts', () => {
  test.each([
    [3, 0],
    [4, 1],
    [7, 1],
    [8, 2],
    [13, 3],
  ])('%i players fill %i court(s)', (playerCount, expected) => {
    expect(maxCourts(playerCount)).toBe(expected);
  });
});
