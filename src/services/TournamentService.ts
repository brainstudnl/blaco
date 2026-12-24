import { getMatch, updateMatchScore } from '@blaco/database/MatchRepository';
import { getPlayersById } from '@blaco/database/PlayerRepository';
import {
  TTournamentWithSchedule,
  getTournament,
  getTournaments,
  insertTournament,
} from '@blaco/database/TournamentRepository';
import {
  MAX_PLAYERS,
  MAX_ROUNDS,
  PLAYERS_PER_COURT,
  generateSchedule,
  maxCourts,
} from '@blaco/domain/americano';
import {
  IStanding,
  computeStandings,
  isValidScore,
} from '@blaco/domain/standings';
import { TVenue, VENUES, isVenue } from '@blaco/domain/venue';
import { IPlayer } from './PlayerService';
import { NotFoundError, ValidationError } from './errors';

export const MIN_POINTS_PER_MATCH = 4;
export const MAX_POINTS_PER_MATCH = 99;

export type TTournamentStatus = 'planned' | 'active' | 'finished';

export interface ITournamentSummary {
  id: number;
  name: string;
  createdAt: string;
  playerCount: number;
  matchesPlayed: number;
  matchesTotal: number;
  status: TTournamentStatus;
}

export interface IMatch {
  id: number;
  court: number;
  sideA: IPlayer[];
  sideB: IPlayer[];
  scoreA: number | null;
  scoreB: number | null;
}

export interface IRound {
  number: number;
  matches: IMatch[];
  resting: IPlayer[];
}

export interface IPlayerStanding extends IStanding {
  name: string;
}

export interface ITournamentDetail extends ITournamentSummary {
  pointsPerMatch: number;
  courts: number;
  venue: TVenue;
  rounds: IRound[];
  standings: IPlayerStanding[];
}

export async function listTournaments(): Promise<ITournamentSummary[]> {
  const tournaments = await getTournaments();

  return tournaments.map((tournament) => {
    const matches = tournament.rounds.flatMap((round) => round.matches);
    const matchesPlayed = matches.filter(
      (match) => match.score_a !== null,
    ).length;

    return {
      id: tournament.id,
      name: tournament.name,
      createdAt: tournament.created_at.toISOString(),
      playerCount: tournament._count.players,
      matchesPlayed,
      matchesTotal: matches.length,
      status: getStatus(matchesPlayed, matches.length),
    };
  });
}

export async function getTournamentDetail(
  id: number,
): Promise<ITournamentDetail> {
  const tournament = Number.isInteger(id) ? await getTournament(id) : null;
  if (!tournament) throw new NotFoundError('Dit toernooi bestaat niet.');

  return toTournamentDetail(tournament);
}

export async function createTournament(
  input: unknown,
): Promise<{ id: number }> {
  const { name, playerIds, courts, venue, rounds, pointsPerMatch } =
    parseTournamentInput(input);

  const players = await getPlayersById(playerIds);
  if (players.length !== playerIds.length) {
    throw new ValidationError(
      'Een van de gekozen spelers bestaat niet meer. Herlaad de pagina en kies opnieuw.',
    );
  }

  const schedule = generateSchedule(playerIds, courts, rounds);
  const tournament = await insertTournament(
    { name, courts, venue, points_per_match: pointsPerMatch },
    playerIds,
    schedule,
  );

  return { id: tournament.id };
}

/** Records the score of a match, or clears it when both scores are null. */
export async function recordScore(matchId: number, input: unknown) {
  const { scoreA, scoreB } = (input ?? {}) as Record<string, unknown>;

  const match = Number.isInteger(matchId) ? await getMatch(matchId) : null;
  if (!match)
    throw new NotFoundError(
      'Deze wedstrijd bestaat niet meer. Herlaad de pagina.',
    );

  if (scoreA === null && scoreB === null) {
    await updateMatchScore(matchId, null, null);
    return;
  }

  const total = match.round.tournament.points_per_match;
  if (
    typeof scoreA !== 'number' ||
    typeof scoreB !== 'number' ||
    !isValidScore(scoreA, scoreB, total)
  ) {
    throw new ValidationError(
      `Vul hele getallen in. Samen moeten ze ${total} zijn.`,
    );
  }

  await updateMatchScore(matchId, scoreA, scoreB);
}

function parseTournamentInput(input: unknown) {
  const { name, playerIds, courts, venue, rounds, pointsPerMatch } = (input ??
    {}) as Record<string, unknown>;

  const trimmedName = typeof name === 'string' ? name.trim() : '';
  if (!trimmedName) throw new ValidationError('Vul een naam in.');
  if (trimmedName.length > 255) {
    throw new ValidationError(
      'De naam is maximaal 255 tekens lang. Maak de naam korter.',
    );
  }

  if (
    !Array.isArray(playerIds) ||
    !playerIds.every((id): id is number => Number.isInteger(id))
  ) {
    throw new ValidationError('Kies de spelers die meedoen.');
  }
  if (new Set(playerIds).size !== playerIds.length) {
    throw new ValidationError(
      'Een speler kan maar één keer meedoen. Kies elke speler één keer.',
    );
  }
  if (playerIds.length < PLAYERS_PER_COURT) {
    throw new ValidationError(
      `Een toernooi heeft minimaal ${PLAYERS_PER_COURT} spelers nodig. Kies er minimaal ${PLAYERS_PER_COURT}.`,
    );
  }
  if (playerIds.length > MAX_PLAYERS) {
    throw new ValidationError(
      `Een toernooi heeft maximaal ${MAX_PLAYERS} spelers. Kies er maximaal ${MAX_PLAYERS}.`,
    );
  }

  if (!isVenue(venue)) {
    throw new ValidationError('Kies waarop jullie spelen.');
  }

  const courtLimit = maxCourts(playerIds.length);
  if (!isIntegerBetween(courts, 1, courtLimit)) {
    const { singular, plural } = VENUES[venue];
    throw new ValidationError(
      courtLimit === 1
        ? `Met ${playerIds.length} spelers speel je op 1 ${singular}. Pas het aantal ${plural} aan.`
        : `Met ${playerIds.length} spelers speel je op 1 tot ${courtLimit} ${plural}. Pas het aantal ${plural} aan.`,
    );
  }
  if (!isIntegerBetween(rounds, 1, MAX_ROUNDS)) {
    throw new ValidationError(
      `Kies een aantal rondes van 1 tot ${MAX_ROUNDS}.`,
    );
  }
  if (
    !isIntegerBetween(
      pointsPerMatch,
      MIN_POINTS_PER_MATCH,
      MAX_POINTS_PER_MATCH,
    )
  ) {
    throw new ValidationError(
      `Kies een aantal punten per wedstrijd van ${MIN_POINTS_PER_MATCH} tot ${MAX_POINTS_PER_MATCH}.`,
    );
  }

  return {
    name: trimmedName,
    playerIds,
    courts,
    venue,
    rounds,
    pointsPerMatch,
  };
}

function isIntegerBetween(
  value: unknown,
  min: number,
  max: number,
): value is number {
  return (
    typeof value === 'number' &&
    Number.isInteger(value) &&
    value >= min &&
    value <= max
  );
}

function getStatus(played: number, total: number): TTournamentStatus {
  if (played === 0) return 'planned';
  return played < total ? 'active' : 'finished';
}

function toTournamentDetail(
  tournament: TTournamentWithSchedule,
): ITournamentDetail {
  const players: IPlayer[] = tournament.players
    .map(({ player }) => ({ id: player.id, name: player.name }))
    .sort((a, b) => a.name.localeCompare(b.name, 'nl'));
  const names = new Map(players.map(({ id, name }) => [id, name]));

  const rounds: IRound[] = tournament.rounds.map((round) => {
    const matches: IMatch[] = round.matches.map((match) => {
      const side = (wanted: 'A' | 'B') =>
        match.players
          .filter((seat) => seat.side === wanted)
          .map(({ player }) => ({ id: player.id, name: player.name }));

      return {
        id: match.id,
        court: match.court,
        sideA: side('A'),
        sideB: side('B'),
        scoreA: match.score_a,
        scoreB: match.score_b,
      };
    });

    const seated = new Set(
      matches.flatMap(({ sideA, sideB }) =>
        [...sideA, ...sideB].map(({ id }) => id),
      ),
    );

    return {
      number: round.number,
      matches,
      resting: players.filter(({ id }) => !seated.has(id)),
    };
  });

  const matches = rounds.flatMap((round) => round.matches);
  const matchesPlayed = matches.filter(
    (match) => match.scoreA !== null && match.scoreB !== null,
  ).length;

  const standings = computeStandings(
    players.map(({ id }) => id),
    matches.map(({ sideA, sideB, scoreA, scoreB }) => ({
      sideA: sideA.map(({ id }) => id),
      sideB: sideB.map(({ id }) => id),
      scoreA,
      scoreB,
    })),
  ).map((standing) => ({ ...standing, name: names.get(standing.playerId)! }));

  return {
    id: tournament.id,
    name: tournament.name,
    createdAt: tournament.created_at.toISOString(),
    playerCount: players.length,
    matchesPlayed,
    matchesTotal: matches.length,
    status: getStatus(matchesPlayed, matches.length),
    pointsPerMatch: tournament.points_per_match,
    courts: tournament.courts,
    venue: tournament.venue,
    rounds,
    standings,
  };
}
