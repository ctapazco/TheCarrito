import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : undefined,
});

export const query = <T>(text: string, params?: unknown[]) => pool.query<T>(text, params);
export const getClient = () => pool.connect();
