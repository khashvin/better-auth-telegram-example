import { config } from 'dotenv'
import { defineConfig } from 'drizzle-kit'

config({ path: ['.env.local', '.env'] })

export default defineConfig({
  dialect: 'sqlite',
  out: './src/db/migrations',
  schema: './src/db/schema/index.ts',
  dbCredentials: {
    url: process.env.CLOUDFLARE_LOCAL_D1_PATH as string,
  },
});