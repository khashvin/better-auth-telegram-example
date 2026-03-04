import { createFileRoute, redirect } from "@tanstack/react-router";
import { authClient } from "#/lib/auth-client";

export const Route = createFileRoute("/")({ 
  loader: async ({ context }) => {
    if (context.session)
      throw redirect({to: "/dashboard"});
  },
  pendingComponent: LoadingPage,
  component: LoginPage 
});

function TelegramIcon() {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="currentColor"
			className="h-5 w-5"
			aria-hidden="true"
		>
			<path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
		</svg>
	);
}

function LoadingPage() {
	return (
		<div className="flex justify-center py-4">
			<div className="h-5 w-5 animate-spin rounded-full border-2 border-(--line) border-t-(--lagoon)" />
		</div>
	);
}

function LoginPage() {
	return (
		<main className="flex min-h-screen items-center justify-center px-4">
			<div className="w-full max-w-sm">
				<div className="island-shell rounded-2xl px-8 py-10 text-center">
					<div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[rgba(79,184,178,0.14)]">
						<TelegramIcon />
					</div>

					<h1 className="display-title mb-2 text-2xl font-bold text-(--sea-ink)">
						Welcome
					</h1>
					<p className="mb-8 text-sm text-(--sea-ink-soft)">
						Sign in with your Telegram account to continue.
					</p>

					<button
						type="button"
						onClick={() => {
							void authClient.signIn.social({
								provider: "telegram",
								callbackURL: "/dashboard",
							});
						}}
						className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-[rgba(50,143,151,0.3)] bg-[#2AABEE] px-5 py-3 text-sm font-semibold text-white no-underline shadow-sm transition hover:-translate-y-0.5 hover:bg-[#229ED9] active:translate-y-0"
					>
						<TelegramIcon />
						Continue with Telegram
					</button>
				</div>

				<p className="mt-6 text-center text-xs text-(--sea-ink-soft)">
					Powered by{" "}
					<a
						href="https://better-auth.com"
						target="_blank"
						rel="noopener noreferrer"
						className="font-medium"
					>
						Better Auth
					</a>
				</p>
			</div>
		</main>
	);
}
