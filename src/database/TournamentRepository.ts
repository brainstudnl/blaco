import { Prisma, Scoring, TournamentFormat, Venue } from '@prisma/client';
import prisma from '@blaco/database/db';
import { IScheduledRound, TPair } from '@blaco/domain/americano';

const tournamentWithSchedule = {
  players: { include: { player: true } },
  rounds: {
    orderBy: { number: 'asc' },
    include: {
      matches: {
        orderBy: { court: 'asc' },
        include: { players: { include: { player: true } } },
      },
    },
  },
} satisfies Prisma.TournamentInclude;

export type TTournamentWithSchedule = Prisma.TournamentGetPayload<{
  include: typeof tournamentWithSchedule;
}>;

export async function getTournaments() {
  return await prisma.tournament.findMany({
    orderBy: [{ starts_on: 'desc' }, { created_at: 'desc' }],
    include: {
      _count: { select: { players: true } },
      rounds: {
        select: { matches: { select: { score_a: true } } },
      },
    },
  });
}

export async function getTournament(
  id: number,
): Promise<TTournamentWithSchedule | null> {
  return await prisma.tournament.findUnique({
    where: { id },
    include: tournamentWithSchedule,
  });
}

/**
 * Stores the tournament with its players, rounds and matches in one go. With
 * fixed teams, every player gets the number of their team.
 */
export async function insertTournament(
  data: {
    name: string;
    points_per_match: number;
    starts_on: Date;
    scoring: Scoring;
    courts: number;
    venue: Venue;
    format: TournamentFormat;
  },
  playerIds: number[],
  rounds: IScheduledRound[],
  teams?: TPair[],
) {
  const teamOf = new Map(
    teams?.flatMap((team, index) => team.map((id) => [id, index + 1])),
  );

  return await prisma.tournament.create({
    data: {
      ...data,
      players: {
        create: playerIds.map((player_id) => ({
          player_id,
          team: teamOf.get(player_id) ?? null,
        })),
      },
      rounds: {
        create: rounds.map(({ number, matches }) => ({
          number,
          matches: {
            create: matches.map(({ court, sideA, sideB }) => ({
              court,
              players: {
                create: [
                  ...sideA.map((player_id) => ({
                    player_id,
                    side: 'A' as const,
                  })),
                  ...sideB.map((player_id) => ({
                    player_id,
                    side: 'B' as const,
                  })),
                ],
              },
            })),
          },
        })),
      },
    },
  });
}
