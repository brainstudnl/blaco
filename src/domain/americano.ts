/**
 * Americano schedule: every round the players are split into matches of two
 * against two, and partners rotate so that everyone plays with and against as
 * many different players as possible. Players who do not fit on a court rest.
 */

export const PLAYERS_PER_COURT = 4;
export const MAX_PLAYERS = 40;
export const MAX_ROUNDS = 40;

export type TPair = [number, number];

export interface IScheduledMatch {
  court: number;
  sideA: TPair;
  sideB: TPair;
}

export interface IScheduledRound {
  number: number;
  matches: IScheduledMatch[];
  resting: number[];
}

export type TRandom = () => number;

const PARTNER_WEIGHT = 1000;
const OPPONENT_WEIGHT = 10;
const SCHEDULE_ATTEMPTS = 8;
const ROUND_RESTARTS = 12;

/** Small seeded generator (mulberry32), so a schedule can be reproduced. */
export function createRandom(seed: number): TRandom {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function maxCourts(playerCount: number): number {
  return Math.floor(playerCount / PLAYERS_PER_COURT);
}

/**
 * The number of rounds after which everyone has rested equally often and has
 * had the chance to partner with every other player.
 */
export function defaultRoundCount(playerCount: number, courts: number): number {
  const resting = playerCount - courts * PLAYERS_PER_COURT;
  if (resting <= 0) return playerCount - 1;

  const cycle = playerCount / greatestCommonDivisor(playerCount, resting);
  return cycle * Math.ceil((playerCount - 1) / cycle);
}

export function generateSchedule(
  playerIds: number[],
  courts: number,
  rounds: number,
  random: TRandom = Math.random,
): IScheduledRound[] {
  assertValidInput(playerIds, courts, rounds);

  let best: { rounds: IScheduledRound[]; cost: number } | null = null;

  for (let attempt = 0; attempt < SCHEDULE_ATTEMPTS; attempt++) {
    const candidate = buildSchedule(playerIds, courts, rounds, random);
    if (!best || candidate.cost < best.cost) best = candidate;
    if (best.cost === 0) break;
  }

  return best!.rounds;
}

function assertValidInput(playerIds: number[], courts: number, rounds: number) {
  if (new Set(playerIds).size !== playerIds.length) {
    throw new RangeError('A player can only take part once.');
  }
  if (playerIds.length < PLAYERS_PER_COURT) {
    throw new RangeError('An Americano needs at least 4 players.');
  }
  if (playerIds.length > MAX_PLAYERS) {
    throw new RangeError(`An Americano has at most ${MAX_PLAYERS} players.`);
  }
  if (
    !Number.isInteger(courts) ||
    courts < 1 ||
    courts > maxCourts(playerIds.length)
  ) {
    throw new RangeError('The number of courts does not fit the players.');
  }
  if (!Number.isInteger(rounds) || rounds < 1 || rounds > MAX_ROUNDS) {
    throw new RangeError(`Rounds must be between 1 and ${MAX_ROUNDS}.`);
  }
}

/** How often two players shared a court, by their position in the player list. */
class PairCounts {
  private counts: Int32Array;

  constructor(private size: number) {
    this.counts = new Int32Array(size * size);
  }

  get(a: number, b: number): number {
    return this.counts[a * this.size + b];
  }

  add(a: number, b: number) {
    this.counts[a * this.size + b] += 1;
    this.counts[b * this.size + a] += 1;
  }
}

function buildSchedule(
  playerIds: number[],
  courts: number,
  roundCount: number,
  random: TRandom,
) {
  // The search works on positions in the player list, not on player ids.
  const positions = playerIds.map((_, position) => position);
  const partners = new PairCounts(playerIds.length);
  const opponents = new PairCounts(playerIds.length);
  const played = new Int32Array(playerIds.length);
  const playingCount = courts * PLAYERS_PER_COURT;
  const rounds: IScheduledRound[] = [];
  let cost = 0;

  for (let number = 1; number <= roundCount; number++) {
    // Those who played least go first; the others rest this round.
    const order = shuffle(positions, random).sort(
      (a, b) => played[a] - played[b],
    );
    const playing = order.slice(0, playingCount);
    const resting = order
      .slice(playingCount)
      .sort((a, b) => a - b)
      .map((position) => playerIds[position]);

    const round = arrangeRound(playing, partners, opponents, random);
    cost += round.cost;

    const matches = round.seats.map((seats, index): IScheduledMatch => {
      const [a1, a2, b1, b2] = seats;
      partners.add(a1, a2);
      partners.add(b1, b2);
      for (const a of [a1, a2]) for (const b of [b1, b2]) opponents.add(a, b);
      for (const position of seats) played[position] += 1;

      return {
        court: index + 1,
        sideA: [playerIds[a1], playerIds[a2]],
        sideB: [playerIds[b1], playerIds[b2]],
      };
    });

    rounds.push({ number, matches, resting });
  }

  return { rounds, cost };
}

/**
 * Seats the playing players four to a court: seats 0 and 1 against 2 and 3.
 * Starts from a random seating and keeps swapping two players for as long as
 * that lowers the number of repeated partners and opponents.
 */
function arrangeRound(
  playing: number[],
  partners: PairCounts,
  opponents: PairCounts,
  random: TRandom,
) {
  const courtCount = playing.length / PLAYERS_PER_COURT;

  const courtCost = (seats: number[], court: number) => {
    const first = court * PLAYERS_PER_COURT;
    const a1 = seats[first];
    const a2 = seats[first + 1];
    const b1 = seats[first + 2];
    const b2 = seats[first + 3];
    const repeatedPartners =
      partners.get(a1, a2) ** 2 + partners.get(b1, b2) ** 2;
    const repeatedOpponents =
      opponents.get(a1, b1) ** 2 +
      opponents.get(a1, b2) ** 2 +
      opponents.get(a2, b1) ** 2 +
      opponents.get(a2, b2) ** 2;

    return (
      PARTNER_WEIGHT * repeatedPartners + OPPONENT_WEIGHT * repeatedOpponents
    );
  };

  /** The cost of the one or two courts that a swap of seats i and j touches. */
  const swapCost = (seats: number[], i: number, j: number) => {
    const courtI = Math.floor(i / PLAYERS_PER_COURT);
    const courtJ = Math.floor(j / PLAYERS_PER_COURT);
    return courtI === courtJ
      ? courtCost(seats, courtI)
      : courtCost(seats, courtI) + courtCost(seats, courtJ);
  };

  const allCourts = Array.from({ length: courtCount }, (_, court) => court);
  let best: { seats: number[]; cost: number } | null = null;

  for (let restart = 0; restart < ROUND_RESTARTS; restart++) {
    const seats = shuffle(playing, random);
    let improved = true;

    while (improved) {
      improved = false;
      for (let i = 0; i < seats.length; i++) {
        for (let j = i + 1; j < seats.length; j++) {
          const before = swapCost(seats, i, j);
          [seats[i], seats[j]] = [seats[j], seats[i]];
          if (swapCost(seats, i, j) < before) {
            improved = true;
          } else {
            [seats[i], seats[j]] = [seats[j], seats[i]];
          }
        }
      }
    }

    const cost = allCourts.reduce(
      (sum, court) => sum + courtCost(seats, court),
      0,
    );
    if (!best || cost < best.cost) best = { seats: [...seats], cost };
    if (cost === 0) break;
  }

  return {
    cost: best!.cost,
    seats: allCourts.map((court) =>
      best!.seats.slice(
        court * PLAYERS_PER_COURT,
        (court + 1) * PLAYERS_PER_COURT,
      ),
    ),
  };
}

export function shuffle<T>(items: T[], random: TRandom): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function greatestCommonDivisor(a: number, b: number): number {
  return b === 0 ? a : greatestCommonDivisor(b, a % b);
}
