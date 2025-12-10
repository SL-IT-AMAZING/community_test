import { config } from "dotenv"
import { defineConfig } from "drizzle-kit"

config({ override: true })

export default defineConfig({
  out: "./drizzle/migrations",
  schema: "./drizzle/db/schema.ts",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
})
