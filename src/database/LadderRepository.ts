import prisma from '@blaco/database/db';

/** The one ladder has id 1. */
const LADDER_ID = 1;

export async function getLadder() {
  return await prisma.ladder.findUnique({ where: { id: LADDER_ID } });
}

export async function saveLadder(data: { winning_score: number }) {
  return await prisma.ladder.upsert({
    where: { id: LADDER_ID },
    create: { id: LADDER_ID, ...data },
    update: data,
  });
}
