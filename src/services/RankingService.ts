import { getPlayedMatches } from '@blaco/database/MatchRepository';
import { getPlayers } from '@blaco/database/PlayerRepository';
import { IStanding, computeStandings } from '@blaco/domain/standings';

export interface IRankedPlayer extends IStanding {
  name: string;
  tournaments: number;
}

/** The standings over all tournaments, for everyone who played a match. */
export async function getRanking(): Promise<IRankedPlayer[]> {
  const [players, matches] = await Promise.all([
    getPlayers(),
    getPlayedMatches(),
  ]);
  const names = new Map(players.map(({ id, name }) => [id, name]));
  const tournaments = new Map<number, Set<number>>();

  const results = matches.map((match) => {
    for (const { player_id } of match.players) {
      if (!tournaments.has(player_id)) tournaments.set(player_id, new Set());
      tournaments.get(player_id)!.add(match.round.tournament_id);
    }

    const side = (wanted: 'A' | 'B') =>
      match.players
        .filter((seat) => seat.side === wanted)
        .map((seat) => seat.player_id);

    return {
      sideA: side('A'),
      sideB: side('B'),
      scoreA: match.score_a,
      scoreB: match.score_b,
    };
  });

  const played = players.filter(({ id }) => tournaments.has(id));

  return computeStandings(
    played.map(({ id }) => id),
    results,
  ).map((standing) => ({
    ...standing,
    name: names.get(standing.playerId)!,
    tournaments: tournaments.get(standing.playerId)!.size,
  }));
}
