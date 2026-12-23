import { PrismaClient } from '@prisma/client';

/**
 * Adds a set of example players, so a fresh database can start a tournament.
 * They stand on the ladder as a pyramid: one at the top, two below, and so on.
 */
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
  data: NAMES.map((name, index) => ({
    name,
    // Positions 0, 1-2, 3-5, 6-9 make levels 1, 2, 3, 4.
    level: Math.floor((Math.sqrt(8 * index + 1) - 1) / 2) + 1,
  })),
  skipDuplicates: true,
});
await prisma.$disconnect();

console.log(`Seeded ${NAMES.length} players.`);
