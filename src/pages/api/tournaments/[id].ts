import { getTournamentDetail } from '@blaco/services/TournamentService';
import { createApiHandler } from '@blaco/utils/api';

export default createApiHandler({
  GET: async (req, res) =>
    res.status(200).json(await getTournamentDetail(Number(req.query.id))),
});
