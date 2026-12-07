/**
 * Database Connection
 * Configures and exports the PostgreSQL database connection.
 */
import { drizzle } from "drizzle-orm/node-postgres";

export const db = drizzle(process.env.DATABASE_URL!);
