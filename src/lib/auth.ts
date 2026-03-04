import { env } from 'cloudflare:workers';
import { drizzleAdapter } from '@better-auth/drizzle-adapter';
import { betterAuth } from 'better-auth'
import { tanstackStartCookies } from 'better-auth/tanstack-start'
import { db } from '#/db';

export const auth = betterAuth({
  baseURL: env.VITE_BASE_URL || 'http://localhost:3000',
  database: drizzleAdapter(db, {
    provider: 'sqlite',
  }),
  socialProviders: {
    telegram: {
      clientId: env.TELEGRAM_CLIENT_ID,
      clientSecret: env.TELEGRAM_CLIENT_SECRET,
    },
  },
  plugins: [tanstackStartCookies()],
})
