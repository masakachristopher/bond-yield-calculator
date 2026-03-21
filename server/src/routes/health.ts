import type { FastifyInstance } from 'fastify';
import { sql } from 'drizzle-orm';

export default async function healthRoutes(app: FastifyInstance) {
  app.get('/health', async () => {
    if (!app.db) {
      return { status: 'ok', db: 'not configured' };
    }

    try {
      await app.db.execute(sql`SELECT 1`);
      return { status: 'ok', db: 'connected' };
    } catch {
      return { status: 'ok', db: 'disconnected' };
    }
  });
}
