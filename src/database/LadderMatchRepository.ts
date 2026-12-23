import prisma from '@blaco/database/db';

export async function getLadderMatches() {
  return await prisma.ladderMatch.findMany({
    include: { challenger: true, defender: true },
    orderBy: { played_at: 'desc' },
  });
}

/**
 * Stores a ladder match. With `levels`, the two players also get their new
 * level in the same transaction, so a match and its swap never come apart.
 */
export async function insertLadderMatch(
  data: {
    challenger_id: number;
    defender_id: number;
    score_challenger: number;
    score_defender: number;
    played_at: Date;
  },
  levels?: { challenger: number; defender: number },
) {
  const [match] = await prisma.$transaction([
    prisma.ladderMatch.create({ data }),
    ...(levels
      ? [
          prisma.player.update({
            where: { id: data.challenger_id },
            data: { level: levels.challenger },
          }),
          prisma.player.update({
            where: { id: data.defender_id },
            data: { level: levels.defender },
          }),
        ]
      : []),
  ]);

  return match;
}
