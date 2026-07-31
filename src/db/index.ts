import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const databaseUrl = process.env.DATABASE_URL;

// In environments without a DATABASE_URL (e.g. the Vercel preview demo),
// we export null clients so the rest of the app keeps running. The UI uses
// in-memory sample data from src/lib/data.ts and does not hit the database
// at runtime. The schema and migrations are provided for production use.
const globalForDb = globalThis as typeof globalThis & {
  __arenaNextJsPostgresqlPool?: Pool;
};

let pool: Pool | null = null;

if (databaseUrl) {
  pool =
    globalForDb.__arenaNextJsPostgresqlPool ??
    new Pool({
      connectionString: databaseUrl,
    });

  if (process.env.NODE_ENV !== "production") {
    globalForDb.__arenaNextJsPostgresqlPool = pool;
  }
}

export { pool };
export const db = pool ? drizzle(pool) : (null as unknown as ReturnType<typeof drizzle>);
