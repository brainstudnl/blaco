import { PrismaClient } from '@prisma/client';

/** Adds a set of example players, so a fresh database can start a tournament. */
const NAMES = [
  'Anna',
  'Bram',
  'Chris',
  'Daan',
  'Eva',
  'Fleur',
  'Gijs',
  'Hanna',
  'Iris',
  'Jesse',
];

const prisma = new PrismaClient();

await prisma.player.createMany({
  data: NAMES.map((name) => ({ name })),
  skipDuplicates: true,
});
await prisma.$disconnect();

console.log(`Seeded ${NAMES.length} players.`);
