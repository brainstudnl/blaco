import {
  createLadderMatch,
  listLadderMatches,
} from '@blaco/services/LadderService';
import { createApiHandler } from '@blaco/utils/api';

export default createApiHandler({
  GET: async (_req, res) => res.status(200).json(await listLadderMatches()),
  POST: async (req, res) =>
    res.status(201).json(await createLadderMatch(req.body)),
});
