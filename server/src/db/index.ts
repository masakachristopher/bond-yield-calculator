import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { getDbEnv } from '../config/db.env';
import * as schema from './schema';

let client: ReturnType<typeof postgres> | null = null;

export function getDb() {
  if (!client) {
    const { DATABASE_URL } = getDbEnv();
    client = postgres(DATABASE_URL);
  }
  return drizzle(client, { schema });
}

export async function closeDb() {
  if (client) {
    await client.end();
    client = null;
  }
}
