import {
  getLadderSettings,
  updateLadderSettings,
} from '@blaco/services/LadderService';
import { createApiHandler } from '@blaco/utils/api';

export default createApiHandler({
  GET: async (_req, res) => res.status(200).json(await getLadderSettings()),
  PUT: async (req, res) =>
    res.status(200).json(await updateLadderSettings(req.body)),
});
