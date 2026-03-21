import type { FastifyInstance } from 'fastify';
import healthRoutes from './health';
import bondRoutes from './bond';

export async function registerRoutes(app: FastifyInstance) {
  await app.register(healthRoutes);
  await app.register(bondRoutes);
}
