import { defineConfig } from "drizzle-kit";

process.loadEnvFile(process.env.ENV_FILE ?? ".env.local");

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dbCredentials: { url: process.env.DATABASE_URL! },
});
