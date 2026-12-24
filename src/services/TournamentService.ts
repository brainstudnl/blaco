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
  TEAM_SIZE,
  TFormat,
  drawTeams,
  generateTeamSchedule,
  isFormat,
  isTeamDivision,
} from '@blaco/domain/fixedTeams';
import {
  IScoring,
  MAX_SCORE,
  POINT_LIMITS,
  TScoring,
  isResult,
  isScoring,
  isScoringPoints,
  ranksByWins,
} from '@blaco/domain/scoring';
import {
  IStanding,
  TStandingsOrder,
  computeStandings,
} from '@blaco/domain/standings';
import { TVenue, VENUES, isVenue } from '@blaco/domain/venue';
import { parseDateOnly } from '@blaco/utils/dateOnly';
import { formatCount } from '@blaco/utils/formatCount';
import { IPlayer } from './PlayerService';
import { NotFoundError, ValidationError } from './errors';

export type TTournamentStatus = 'planned' | 'active' | 'finished';

export interface ITournamentSummary {
  id: number;
  name: string;
  /** The day the tournament starts, as "2026-12-23". */
  startsOn: string;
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
  /**
   * With fixed teams a row is a team: these are its players, `name` joins
   * their names and `playerId` is the number of the team.
   */
  members?: IPlayer[];
}

export interface ITournamentDetail extends ITournamentSummary {
  /** How a match is scored. `pointsPerMatch` is its total or target. */
  scoring: TScoring;
  pointsPerMatch: number;
  courts: number;
  venue: TVenue;
  format: TFormat;
  rounds: IRound[];
  standings: IPlayerStanding[];
}

const WRONG_RESULT: Record<TScoring, (_points: number) => string> = {
  TOTAL: (points) => `Vul hele getallen in. Samen moeten ze ${points} zijn.`,
  FIRST_TO: (points) =>
    `Een wedstrijd is klaar bij ${formatCount(points, 'punt', 'punten')}. Geef de winnaar ${formatCount(points, 'punt', 'punten')} en de ander minder.`,
  FREE: () => `Vul hele getallen van 0 tot ${MAX_SCORE} in.`,
};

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
      startsOn: toDay(tournament.starts_on),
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
  const { name, playerIds, courts, venue, format, rounds, scoring, startsOn } =
    parseTournamentInput(input);
  const data = {
    name,
    starts_on: startsOn,
    courts,
    venue,
    format,
    scoring: scoring.scoring,
    points_per_match: scoring.points,
  };
  const chosenTeams = (input as { teams?: unknown }).teams;

  const players = await getPlayersById(playerIds);
  if (players.length !== playerIds.length) {
    throw new ValidationError(
      'Een van de gekozen spelers bestaat niet meer. Herlaad de pagina en kies opnieuw.',
    );
  }

  if (format === 'AMERICANO') {
    const tournament = await insertTournament(
      data,
      playerIds,
      generateSchedule(playerIds, courts, rounds),
    );

    return { id: tournament.id };
  }

  // Teams that the form sends were picked by hand; without them the app draws.
  if (chosenTeams !== undefined && !isTeamDivision(playerIds, chosenTeams)) {
    throw new ValidationError(
      'De teams kloppen niet met de gekozen spelers. Herlaad de pagina en kies opnieuw.',
    );
  }
  const teams = chosenTeams ?? drawTeams(playerIds);

  const tournament = await insertTournament(
    data,
    playerIds,
    generateTeamSchedule(teams, courts, rounds),
    teams,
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

  const { scoring, points_per_match: points } = match.round.tournament;
  if (
    typeof scoreA !== 'number' ||
    typeof scoreB !== 'number' ||
    !isResult(scoreA, scoreB, { scoring, points })
  ) {
    throw new ValidationError(WRONG_RESULT[scoring](points));
  }

  await updateMatchScore(matchId, scoreA, scoreB);
}

function parseTournamentInput(input: unknown) {
  const {
    name,
    playerIds,
    courts,
    venue,
    format,
    rounds,
    scoring,
    pointsPerMatch,
    startsOn,
  } = (input ?? {}) as Record<string, unknown>;

  const trimmedName = typeof name === 'string' ? name.trim() : '';
  if (!trimmedName) throw new ValidationError('Vul een naam in.');
  if (trimmedName.length > 255) {
    throw new ValidationError(
      'De naam is maximaal 255 tekens lang. Maak de naam korter.',
    );
  }

  const startDate = parseDateOnly(startsOn);
  if (!startDate) {
    throw new ValidationError(
      'Vul een startdatum in, bijvoorbeeld 23-12-2026.',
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

  if (!isFormat(format)) {
    throw new ValidationError('Kies hoe de teams worden gemaakt.');
  }
  if (format === 'FIXED_TEAMS' && playerIds.length % TEAM_SIZE !== 0) {
    throw new ValidationError(
      'Vaste teams zijn met een even aantal spelers. Kies een speler erbij of haal er een weg.',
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

  return {
    name: trimmedName,
    playerIds,
    courts,
    venue,
    format,
    rounds,
    scoring: parseScoring(scoring, pointsPerMatch),
    startsOn: startDate,
  };
}

function parseScoring(scoring: unknown, points: unknown): IScoring {
  if (!isScoring(scoring)) {
    throw new ValidationError('Kies hoe jullie de punten tellen.');
  }
  if (scoring === 'FREE') return { scoring, points: 0 };

  if (!isScoringPoints(scoring, points)) {
    const { min, max } = POINT_LIMITS[scoring];
    throw new ValidationError(
      `Kies een aantal punten per wedstrijd van ${min} tot ${max}.`,
    );
  }

  return { scoring, points: points as number };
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

/** The database keeps a day as midnight UTC. */
function toDay(date: Date): string {
  return date.toISOString().slice(0, 10);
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

  const order: TStandingsOrder = ranksByWins(tournament.scoring)
    ? 'WINS'
    : 'POINTS';
  const standings =
    tournament.format === 'FIXED_TEAMS'
      ? toTeamStandings(tournament, players, matches, order)
      : computeStandings(
          players.map(({ id }) => id),
          matches.map(({ sideA, sideB, scoreA, scoreB }) => ({
            sideA: sideA.map(({ id }) => id),
            sideB: sideB.map(({ id }) => id),
            scoreA,
            scoreB,
          })),
          order,
        ).map((standing) => ({
          ...standing,
          name: names.get(standing.playerId)!,
        }));

  return {
    id: tournament.id,
    name: tournament.name,
    startsOn: toDay(tournament.starts_on),
    playerCount: players.length,
    matchesPlayed,
    matchesTotal: matches.length,
    status: getStatus(matchesPlayed, matches.length),
    scoring: tournament.scoring,
    pointsPerMatch: tournament.points_per_match,
    courts: tournament.courts,
    venue: tournament.venue,
    format: tournament.format,
    rounds,
    standings,
  };
}

/**
 * The standings of a tournament with fixed teams: one row per team. A side of
 * a match is one team, so the first player of a side says which.
 */
function toTeamStandings(
  tournament: TTournamentWithSchedule,
  players: IPlayer[],
  matches: IMatch[],
  order: TStandingsOrder,
): IPlayerStanding[] {
  const teamOf = new Map(
    tournament.players.map(({ player_id, team }) => [player_id, team ?? 0]),
  );
  const members = new Map<number, IPlayer[]>();
  for (const player of players) {
    const team = teamOf.get(player.id)!;
    members.set(team, [...(members.get(team) ?? []), player]);
  }

  return computeStandings(
    [...members.keys()].sort((a, b) => a - b),
    matches.map(({ sideA, sideB, scoreA, scoreB }) => ({
      sideA: [teamOf.get(sideA[0].id)!],
      sideB: [teamOf.get(sideB[0].id)!],
      scoreA,
      scoreB,
    })),
    order,
  ).map((standing) => {
    const team = members.get(standing.playerId)!;

    return {
      ...standing,
      name: team.map(({ name }) => name).join(' en '),
      members: team,
    };
  });
}
