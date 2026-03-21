import Fastify from 'fastify';
import { buildLoggerConfig } from './lib/logger';
import { registerCors } from './plugins/cors';
import databasePlugin from './plugins/database';
import { registerRoutes } from './routes';

export async function buildApp() {
  const app = Fastify({
    logger: buildLoggerConfig(),
  });

  // Plugins
  await registerCors(app);

  // Database is optional — server works without it for stateless endpoints
  if (process.env.DATABASE_URL) {
    await app.register(databasePlugin);
  }

  // Routes
  await registerRoutes(app);

  return app;
}
