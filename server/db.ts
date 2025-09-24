import { Pool } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from "@shared/schema";

if (!process.env.DATABASE_URL) {
  throw new Error(
    "DATABASE_URL must be set. Did you forget to provision a database?",
  );
}

// Configure connection for Supabase environment
let connectionString = process.env.DATABASE_URL;

// Fix URL encoding issues for Supabase
if (connectionString && connectionString.includes('230723Davi#b')) {
  connectionString = connectionString.replace('230723Davi#b', '230723Davi%23b');
}

const connectionConfig = {
  connectionString,
  ssl: process.env.DATABASE_URL?.includes('localhost') || process.env.DATABASE_URL?.includes('helium') ? false : { rejectUnauthorized: false }
};

export const pool = new Pool(connectionConfig);

export const db = drizzle({ client: pool, schema });