import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

const username = process.env.DB_USERNAME!;
const password = process.env.DB_PASSWORD!;
const host = process.env.DB_HOST!;
const port = process.env.DB_PORT!;
const database = process.env.DB_DATABASE!;
const url = `postgresql://${username}:${password}@${host}:${port}/${database}`;
const client = postgres(url, { prepare: false });

export const dbClient = drizzle({ client });