const requiredEnvVars = ['DATABASE_URL'] as const;

function getDbEnv() {
  const missing = requiredEnvVars.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }

  return {
    DATABASE_URL: process.env.DATABASE_URL!,
  } as const;
}

export type DbEnv = ReturnType<typeof getDbEnv>;
export { getDbEnv };
