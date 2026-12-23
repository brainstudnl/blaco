import {
  createTournament,
  listTournaments,
} from '@blaco/services/TournamentService';
import { createApiHandler } from '@blaco/utils/api';

export default createApiHandler({
  GET: async (_req, res) => res.status(200).json(await listTournaments()),
  POST: async (req, res) =>
    res.status(201).json(await createTournament(req.body)),
});
