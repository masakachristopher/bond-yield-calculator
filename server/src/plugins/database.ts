import fp from 'fastify-plugin';
import type { FastifyInstance } from 'fastify';
import { closeDb, getDb } from '../db';

declare module 'fastify' {
  interface FastifyInstance {
    db: ReturnType<typeof getDb>;
  }
}

export default fp(async (app: FastifyInstance) => {
  app.decorate('db', getDb());

  app.addHook('onClose', async () => {
    app.log.info('Closing database connection');
    await closeDb();
  });
});
