import prisma from '@blaco/database/db';

export async function getMatch(id: number) {
  return await prisma.match.findUnique({
    where: { id },
    include: { round: { include: { tournament: true } } },
  });
}

/** All matches with a score, over all tournaments. */
export async function getPlayedMatches() {
  return await prisma.match.findMany({
    where: { score_a: { not: null }, score_b: { not: null } },
    include: {
      players: true,
      round: { select: { tournament_id: true } },
    },
  });
}

export async function updateMatchScore(
  id: number,
  score_a: number | null,
  score_b: number | null,
) {
  return await prisma.match.update({
    where: { id },
    data: { score_a, score_b },
  });
}
