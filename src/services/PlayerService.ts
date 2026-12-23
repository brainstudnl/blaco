import { Prisma } from '@prisma/client';
import {
  findPlayerByName,
  getPlayers,
  insertPlayer,
} from '@blaco/database/PlayerRepository';
import { ValidationError } from './errors';

export interface IPlayer {
  id: number;
  name: string;
}

const MAX_NAME_LENGTH = 255;
const DUPLICATE_NAME =
  'Er is al een speler met deze naam. Zet er bijvoorbeeld een achternaam bij.';

export async function listPlayers(): Promise<IPlayer[]> {
  const players = await getPlayers();
  return players.map(({ id, name }) => ({ id, name }));
}

export async function createPlayer(input: unknown): Promise<IPlayer> {
  const name = typeof input === 'string' ? input.trim() : '';

  if (!name) throw new ValidationError('Vul een naam in.');
  if (name.length > MAX_NAME_LENGTH) {
    throw new ValidationError(
      `De naam is maximaal ${MAX_NAME_LENGTH} tekens lang. Maak de naam korter.`,
    );
  }
  if (await findPlayerByName(name)) throw new ValidationError(DUPLICATE_NAME);

  try {
    const player = await insertPlayer(name);
    return { id: player.id, name: player.name };
  } catch (error) {
    // Two people adding the same name at once: the unique index decides.
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === 'P2002'
    ) {
      throw new ValidationError(DUPLICATE_NAME);
    }
    throw error;
  }
}
