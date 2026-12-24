import { describe, expect, test } from 'bun:test';
import { IScheduledRound, TPair, createRandom } from './americano';
import {
  drawTeams,
  generateTeamSchedule,
  isFormat,
  isTeamDivision,
  roundsPerCycle,
} from './fixedTeams';

const players = (count: number) =>
  Array.from({ length: count }, (_, index) => index + 1);

/** Teams 1-2, 3-4, 5-6 and so on. */
const teamsOf = (count: number): TPair[] =>
  Array.from({ length: count }, (_, team) => [team * 2 + 1, team * 2 + 2]);

const teamKey = (side: number[]) => [...side].sort((a, b) => a - b).join('+');

function meetings(rounds: IScheduledRound[]) {
  const counts = new Map<string, number>();
  for (const { matches } of rounds) {
    for (const { sideA, sideB } of matches) {
      const key = [teamKey(sideA), teamKey(sideB)].sort().join(' v ');
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
  }
  return counts;
}

describe('drawTeams', () => {
  test('puts every player in exactly one team of two', () => {
    const teams = drawTeams(players(10), createRandom(1));

    expect(teams).toHaveLength(5);
    expect(teams.flat().sort((a, b) => a - b)).toEqual(players(10));
  });

  test('draws different teams with a different seed', () => {
    const first = drawTeams(players(12), createRandom(1));
    const second = drawTeams(players(12), createRandom(2));

    expect(first).not.toEqual(second);
  });

  test('rejects an odd number of players', () => {
    expect(() => drawTeams(players(5))).toThrow(RangeError);
  });
});

describe('isTeamDivision', () => {
  test('accepts teams that hold every player once', () => {
    expect(
      isTeamDivision(
        [1, 2, 3, 4],
        [
          [4, 1],
          [2, 3],
        ],
      ),
    ).toBe(true);
  });

  test.each([
    [
      'a player twice',
      [
        [1, 2],
        [2, 3],
      ],
    ],
    [
      'a player who does not take part',
      [
        [1, 2],
        [3, 9],
      ],
    ],
    ['a player left out', [[1, 2]]],
    ['a team of three', [[1, 2, 3], [4]]],
    ['a team of one', [[1], [2], [3], [4]]],
    ['no list', 'teams'],
    [
      'names',
      [
        ['1', '2'],
        ['3', '4'],
      ],
    ],
  ])('rejects %s', (_label, teams) => {
    expect(isTeamDivision([1, 2, 3, 4], teams)).toBe(false);
  });
});

describe('roundsPerCycle', () => {
  test.each([
    // teams, courts, rounds
    [2, 1, 1],
    [3, 1, 3],
    [4, 2, 3],
    [4, 1, 6],
    [5, 2, 5],
    [6, 3, 5],
    [8, 4, 7],
  ])('%i teams on %i court(s) need %i rounds', (teamCount, courts, rounds) => {
    expect(roundsPerCycle(teamCount, courts)).toBe(rounds);
  });
});

describe('generateTeamSchedule', () => {
  test.each([
    [2, 1],
    [3, 1],
    [4, 2],
    [5, 2],
    [6, 3],
    [7, 3],
    [20, 10],
  ])(
    'lets %i teams on %i full court(s) meet exactly once',
    (teamCount, courts) => {
      const schedule = generateTeamSchedule(
        teamsOf(teamCount),
        courts,
        roundsPerCycle(teamCount, courts),
        createRandom(3),
      );
      const counts = [...meetings(schedule).values()];

      expect(counts).toHaveLength((teamCount * (teamCount - 1)) / 2);
      expect(Math.max(...counts)).toBe(1);
    },
  );

  // With courts to spare for the teams, a court is never left empty: near the
  // end two teams can meet again before the last pairing is played.
  test.each([
    [4, 1],
    [6, 2],
    [8, 3],
    [10, 4],
  ])(
    'lets %i teams on %i court(s) all meet, at most twice',
    (teamCount, courts) => {
      const schedule = generateTeamSchedule(
        teamsOf(teamCount),
        courts,
        roundsPerCycle(teamCount, courts),
        createRandom(3),
      );
      const counts = [...meetings(schedule).values()];

      expect(counts).toHaveLength((teamCount * (teamCount - 1)) / 2);
      expect(Math.max(...counts)).toBeLessThanOrEqual(2);
    },
  );

  test.each([
    [4, 2, 9],
    [5, 2, 12],
    [6, 2, 20],
    [7, 3, 10],
  ])(
    'fills every court and seats nobody twice: %i teams, %i courts, %i rounds',
    (teamCount, courts, rounds) => {
      const teams = teamsOf(teamCount);
      const known = new Set(teams.map(teamKey));
      const schedule = generateTeamSchedule(
        teams,
        courts,
        rounds,
        createRandom(4),
      );

      expect(schedule.map((round) => round.number)).toEqual(players(rounds));
      for (const round of schedule) {
        expect(round.matches.map((match) => match.court)).toEqual(
          players(courts),
        );
        for (const { sideA, sideB } of round.matches) {
          expect(known.has(teamKey(sideA))).toBe(true);
          expect(known.has(teamKey(sideB))).toBe(true);
        }

        const seated = round.matches.flatMap((m) => [...m.sideA, ...m.sideB]);
        expect([...seated, ...round.resting].sort((a, b) => a - b)).toEqual(
          players(teamCount * 2),
        );
      }
    },
  );

  test('keeps meetings level when the round robin repeats', () => {
    const schedule = generateTeamSchedule(teamsOf(4), 2, 9, createRandom(5));
    const counts = [...meetings(schedule).values()];

    expect(counts).toEqual([3, 3, 3, 3, 3, 3]);
  });

  test('lets teams rest about equally often', () => {
    const schedule = generateTeamSchedule(teamsOf(5), 2, 10, createRandom(6));
    const rests = new Map<number, number>();
    for (const { resting } of schedule) {
      for (const id of resting) rests.set(id, (rests.get(id) ?? 0) + 1);
    }

    expect([...rests.values()]).toEqual(Array(10).fill(2));
  });

  test.each([
    ['one team', teamsOf(1), 1, 3],
    ['more courts than the teams fill', teamsOf(3), 2, 3],
    ['no courts', teamsOf(4), 0, 3],
    ['no rounds', teamsOf(4), 2, 0],
    ['too many rounds', teamsOf(4), 2, 41],
    [
      'a player in two teams',
      [
        [1, 2],
        [2, 3],
      ] as TPair[],
      1,
      3,
    ],
  ])('rejects %s', (_label, teams, courts, rounds) => {
    expect(() => generateTeamSchedule(teams, courts, rounds)).toThrow(
      RangeError,
    );
  });
});

test('isFormat knows the two formats', () => {
  expect(isFormat('AMERICANO')).toBe(true);
  expect(isFormat('FIXED_TEAMS')).toBe(true);
  expect(isFormat('KNOCKOUT')).toBe(false);
  expect(isFormat(undefined)).toBe(false);
});
