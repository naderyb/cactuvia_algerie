import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

const url = process.env.DATABASE_URL;
if (!url) throw new Error("Variable d’environnement manquante : DATABASE_URL");

// Une seule connexion partagée, même avec le rechargement à chaud en développement.
const store = globalThis as unknown as { sql?: ReturnType<typeof postgres> };
export const client = store.sql ?? postgres(url, { prepare: false, max: 10 });
if (process.env.NODE_ENV !== "production") store.sql = client;

export const db = drizzle(client, { schema });
