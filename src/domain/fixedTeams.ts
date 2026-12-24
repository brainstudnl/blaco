/**
 * A tournament with fixed teams: the players form teams of two that stay
 * together, and every team plays every other team (a round robin). Teams that
 * do not fit on a court rest.
 */
import {
  IScheduledRound,
  MAX_PLAYERS,
  MAX_ROUNDS,
  PLAYERS_PER_COURT,
  TPair,
  TRandom,
  shuffle,
} from './americano';

export const TEAM_SIZE = 2;

/** How the sides of a match are made: new partners each round, or fixed teams. */
export const FORMATS = ['AMERICANO', 'FIXED_TEAMS'] as const;

export type TFormat = (typeof FORMATS)[number];

export function isFormat(value: unknown): value is TFormat {
  return FORMATS.includes(value as TFormat);
}

/** Two teams by their position in the list of teams. */
type TPairing = [number, number];

/** Splits the players into teams of two at random. */
export function drawTeams(
  playerIds: number[],
  random: TRandom = Math.random,
): TPair[] {
  if (playerIds.length % TEAM_SIZE !== 0) {
    throw new RangeError('Fixed teams need an even number of players.');
  }

  const order = shuffle(playerIds, random);
  return Array.from({ length: order.length / TEAM_SIZE }, (_, team) => [
    order[team * TEAM_SIZE],
    order[team * TEAM_SIZE + 1],
  ]);
}

/** Whether the teams hold every one of the players exactly once, two by two. */
export function isTeamDivision(
  playerIds: number[],
  teams: unknown,
): teams is TPair[] {
  if (!Array.isArray(teams)) return false;
  if (
    !teams.every(
      (team) =>
        Array.isArray(team) &&
        team.length === TEAM_SIZE &&
        team.every((id) => Number.isInteger(id)),
    )
  ) {
    return false;
  }

  const members = teams.flat() as number[];
  const wanted = new Set(playerIds);

  return (
    members.length === playerIds.length &&
    new Set(members).size === members.length &&
    members.every((id) => wanted.has(id))
  );
}

/** The number of rounds after which every team has played every other team. */
export function roundsPerCycle(teamCount: number, courts: number): number {
  const pairings = (teamCount * (teamCount - 1)) / 2;
  const met = new Set<string>();
  let rounds = 0;

  for (const round of pairRounds(teamCount, courts)) {
    rounds += 1;
    // The sides swap between cycles, so the lower team goes first here.
    for (const [a, b] of round) met.add(`${Math.min(a, b)}-${Math.max(a, b)}`);
    if (met.size === pairings) break;
  }

  return rounds;
}

export function generateTeamSchedule(
  teams: TPair[],
  courts: number,
  rounds: number,
  random: TRandom = Math.random,
): IScheduledRound[] {
  assertValidInput(teams, courts, rounds);

  // A random order, so the same teams do not always meet first.
  const order = shuffle(teams, random);
  const schedule: IScheduledRound[] = [];

  for (const pairings of pairRounds(order.length, courts)) {
    const number = schedule.length + 1;
    const playing = new Set(pairings.flat());

    schedule.push({
      number,
      // The matches move a court along each round, so no team owns a court.
      matches: pairings.map(([a, b], index) => ({
        court: ((index + number - 1) % pairings.length) + 1,
        sideA: order[a],
        sideB: order[b],
      })),
      resting: order
        .filter((_, team) => !playing.has(team))
        .flat()
        .sort((a, b) => a - b),
    });

    if (number === rounds) break;
  }

  for (const round of schedule) round.matches.sort((a, b) => a.court - b.court);

  return schedule;
}

function assertValidInput(teams: TPair[], courts: number, rounds: number) {
  const members = teams.flat();

  if (new Set(members).size !== members.length) {
    throw new RangeError('A player can only take part once.');
  }
  if (members.length < PLAYERS_PER_COURT) {
    throw new RangeError('A tournament needs at least 2 teams.');
  }
  if (members.length > MAX_PLAYERS) {
    throw new RangeError(`A tournament has at most ${MAX_PLAYERS} players.`);
  }
  if (
    !Number.isInteger(courts) ||
    courts < 1 ||
    courts > Math.floor(teams.length / 2)
  ) {
    throw new RangeError('The number of courts does not fit the teams.');
  }
  if (!Number.isInteger(rounds) || rounds < 1 || rounds > MAX_ROUNDS) {
    throw new RangeError(`Rounds must be between 1 and ${MAX_ROUNDS}.`);
  }
}

/**
 * Endless rounds of `courts` pairings each. The pairings come from a queue
 * that holds one round robin after another, and a round takes the first ones
 * whose teams are still free. So nobody meets a team again before the queue
 * has no other match for that court.
 */
function* pairRounds(
  teamCount: number,
  courts: number,
): Generator<TPairing[], never> {
  const queue: TPairing[] = [];
  let cycle = 0;

  while (true) {
    const round: TPairing[] = [];
    const busy = new Set<number>();

    while (round.length < courts) {
      let index = queue.findIndex(([a, b]) => !busy.has(a) && !busy.has(b));
      if (index === -1) {
        const start = queue.length;
        queue.push(...roundRobin(teamCount, cycle++));
        index = queue.findIndex(
          ([a, b], at) => at >= start && !busy.has(a) && !busy.has(b),
        );
      }

      const [pairing] = queue.splice(index, 1);
      round.push(pairing);
      busy.add(pairing[0]).add(pairing[1]);
    }

    yield round;
  }
}

/**
 * Every pairing of the teams once, round by round (the circle method): one
 * team stays in place and the others turn around it. With an odd number of
 * teams an empty place turns along, and whoever meets it has no match.
 */
function roundRobin(teamCount: number, cycle: number): TPairing[] {
  const BYE = -1;
  const places = Array.from({ length: teamCount }, (_, team) => team);
  if (places.length % 2) places.push(BYE);

  const pairings: TPairing[] = [];

  for (let turn = 0; turn < places.length - 1; turn++) {
    for (let i = 0; i < places.length / 2; i++) {
      const a = places[i];
      const b = places[places.length - 1 - i];
      if (a === BYE || b === BYE) continue;

      // The sides swap every other cycle.
      pairings.push(cycle % 2 ? [b, a] : [a, b]);
    }

    places.splice(1, 0, places.pop()!);
  }

  return pairings;
}
