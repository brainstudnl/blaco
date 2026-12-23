import { recordScore } from '@blaco/services/TournamentService';
import { createApiHandler } from '@blaco/utils/api';

export default createApiHandler({
  PUT: async (req, res) => {
    await recordScore(Number(req.query.id), req.body);
    return res.status(204).end();
  },
});
