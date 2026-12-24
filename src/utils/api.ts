import type { NextApiHandler, NextApiRequest, NextApiResponse } from 'next';
import { NotFoundError, ValidationError } from '@blaco/services/errors';

/**
 * Routes a request to the handler for its method and turns errors into a
 * JSON response with a message the page can show.
 */
export function createApiHandler(handlers: Record<string, NextApiHandler>) {
  return async function handler(req: NextApiRequest, res: NextApiResponse) {
    const handle = handlers[req.method ?? ''];

    if (!handle) {
      res.setHeader('Allow', Object.keys(handlers).join(', '));
      return res
        .status(405)
        .json({ message: `Method ${req.method} is not allowed.` });
    }

    try {
      await handle(req, res);
    } catch (error) {
      if (error instanceof ValidationError) {
        return res.status(422).json({ message: error.message });
      }
      if (error instanceof NotFoundError) {
        return res.status(404).json({ message: error.message });
      }

      console.error(error);
      return res
        .status(500)
        .json({ message: 'Dat is niet gelukt. Probeer het opnieuw.' });
    }
  };
}
