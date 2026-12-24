import {
  getLadderMatches,
  insertLadderMatch,
} from '@blaco/database/LadderMatchRepository';
import { getLadder, saveLadder } from '@blaco/database/LadderRepository';
import { getPlayers } from '@blaco/database/PlayerRepository';
import {
  DEFAULT_WINNING_SCORE,
  MAX_WINNING_SCORE,
  MIN_WINNING_SCORE,
  getDefenders,
  isFinishedScore,
  isWinningScore,
} from '@blaco/domain/ladder';
import { IPlayer } from './PlayerService';
import { ValidationError } from './errors';

export interface ILadderPlayer extends IPlayer {
  level: number;
}

export interface ILadderMatch {
  id: number;
  challenger: IPlayer;
  defender: IPlayer;
  scoreChallenger: number;
  scoreDefender: number;
  playedAt: string;
}

export interface ILadderSettings {
  /** The number of points a ladder match is played to. */
  winningScore: number;
}

export async function getLadderSettings(): Promise<ILadderSettings> {
  const ladder = await getLadder();
  return { winningScore: ladder?.winning_score ?? DEFAULT_WINNING_SCORE };
}

export async function updateLadderSettings(
  input: unknown,
): Promise<ILadderSettings> {
  const { winningScore } = (input ?? {}) as Record<string, unknown>;

  if (!isWinningScore(winningScore)) {
    throw new ValidationError(
      `Kies een aantal punten van ${MIN_WINNING_SCORE} tot ${MAX_WINNING_SCORE}.`,
    );
  }

  const ladder = await saveLadder({ winning_score: winningScore });
  return { winningScore: ladder.winning_score };
}

export async function listLadderPlayers(): Promise<ILadderPlayer[]> {
  const players = await getPlayers();
  return players.map(({ id, name, level }) => ({ id, name, level }));
}

export async function listLadderMatches(): Promise<ILadderMatch[]> {
  const matches = await getLadderMatches();

  return matches.map((match) => ({
    id: match.id,
    challenger: { id: match.challenger.id, name: match.challenger.name },
    defender: { id: match.defender.id, name: match.defender.name },
    scoreChallenger: match.score_challenger,
    scoreDefender: match.score_defender,
    playedAt: match.played_at.toISOString(),
  }));
}

/** Records a ladder match. A challenger who wins swaps level with the defender. */
export async function createLadderMatch(
  input: unknown,
): Promise<{ id: number }> {
  const { challenger_id, defender_id, score_challenger, score_defender } =
    (input ?? {}) as Record<string, unknown>;
  const playedAt = new Date((input as { played_at?: string })?.played_at ?? '');

  const [players, { winningScore }] = await Promise.all([
    listLadderPlayers(),
    getLadderSettings(),
  ]);
  const challenger = players.find(({ id }) => id === challenger_id);
  const defender = getDefenders(challenger?.id ?? null, players).find(
    ({ id }) => id === defender_id,
  );

  if (!challenger) throw new ValidationError('Kies een uitdager.');
  if (!defender) {
    throw new ValidationError(
      'De uitdager mag alleen iemand van de trede erboven uitdagen. Herlaad de pagina en kies opnieuw.',
    );
  }
  if (
    typeof score_challenger !== 'number' ||
    typeof score_defender !== 'number' ||
    !isFinishedScore(score_challenger, score_defender, winningScore)
  ) {
    throw new ValidationError(
      `Een wedstrijd is klaar bij ${winningScore} punten. Geef de winnaar ${winningScore} punten en de ander minder.`,
    );
  }
  if (Number.isNaN(playedAt.getTime())) {
    throw new ValidationError('Vul in wanneer de wedstrijd is gespeeld.');
  }

  const challengerWon = score_challenger > score_defender;
  const match = await insertLadderMatch(
    {
      challenger_id: challenger.id,
      defender_id: defender.id,
      score_challenger,
      score_defender,
      played_at: playedAt,
    },
    challengerWon
      ? { challenger: defender.level, defender: challenger.level }
      : undefined,
  );

  return { id: match.id };
}
