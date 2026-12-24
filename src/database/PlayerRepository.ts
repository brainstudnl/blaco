import { Player } from '@prisma/client';
import prisma from '@blaco/database/db';

export async function getPlayers(): Promise<Player[]> {
  return await prisma.player.findMany({ orderBy: { name: 'asc' } });
}

export async function getPlayersById(ids: number[]): Promise<Player[]> {
  return await prisma.player.findMany({ where: { id: { in: ids } } });
}

export async function findPlayerByName(name: string): Promise<Player | null> {
  return await prisma.player.findUnique({ where: { name } });
}

export async function insertPlayer(name: string): Promise<Player> {
  return await prisma.player.create({ data: { name } });
}
