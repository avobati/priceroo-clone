import { neon } from "@neondatabase/serverless";

let sqlInstance: ReturnType<typeof neon> | null = null;

export function hasDatabaseUrl() {
  return Boolean(process.env.DATABASE_URL);
}

export function getSql() {
  if (!process.env.DATABASE_URL) {
    return null;
  }

  if (!sqlInstance) {
    sqlInstance = neon(process.env.DATABASE_URL);
  }

  return sqlInstance;
}
