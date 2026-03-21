import type { FastifyServerOptions } from 'fastify';
import { env } from '../config/env';

export function buildLoggerConfig(): FastifyServerOptions['logger'] {
  if (env.NODE_ENV === 'development') {
    return {
      level: env.LOG_LEVEL,
      transport: {
        target: 'pino-pretty',
        options: {
          translateTime: 'yyyy-mm-dd HH:MM:ss',
          colorize: true,
          ignore: 'pid,hostname',
          messageFormat: '{msg} — {reqId} {req.method} {req.url}'
        },
      },
    };
  }

  return {
    level: env.LOG_LEVEL,
  };
}
