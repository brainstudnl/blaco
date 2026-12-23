import { createPlayer, listPlayers } from '@blaco/services/PlayerService';
import { createApiHandler } from '@blaco/utils/api';

export default createApiHandler({
  GET: async (_req, res) => res.status(200).json(await listPlayers()),
  POST: async (req, res) =>
    res.status(201).json(await createPlayer(req.body?.name)),
});
