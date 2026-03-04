import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  out: './src/db/migrations',
  dialect: 'sqlite',
  schema: './src/db/schema/index.ts',
  driver: 'd1-http',
  dbCredentials: {
    accountId: process.env.CLOUDFLARE_ACCOUNT_ID!,
    token: process.env.CLOUDFLARE_API_TOKEN!,
    databaseId: process.env.CLOUDFLARE_D1_ID!,
  }
});