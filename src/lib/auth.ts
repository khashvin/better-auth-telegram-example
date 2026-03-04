import { betterAuth } from 'better-auth'
import { tanstackStartCookies } from 'better-auth/tanstack-start'

export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    telegram: {
      clientId: process.env.TELEGRAM_CLIENT_ID as string,
      clientSecret: process.env.TELEGRAM_CLIENT_SECRET as string,
    },
  },
  plugins: [tanstackStartCookies()],
})
