import { createFileRoute, redirect } from '@tanstack/react-router'
import { authClient } from '#/lib/auth-client'

export const Route = createFileRoute('/dashboard')({ 
  loader: async ({ context }) => {
    if (!context.session || !context.user)
      throw redirect({to: "/"});

    return {
      user: context.user,
      session: context.session,
    }
  },
  pendingComponent: LoadingPage,
  component: DashboardPage
})


function LoadingPage() {
  return (
    <main className="flex min-h-screen items-center justify-center">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-(--line) border-t-(--lagoon)" />
      </main>
  )
}

function DashboardPage() {
  const { user } = Route.useLoaderData();
  const navigate = Route.useNavigate();
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="island-shell rounded-2xl px-8 py-10">
          <div className="mb-6 flex flex-col items-center gap-3">
            {user.image ? (
              <img
                src={user.image}
                alt=""
                className="h-20 w-20 rounded-full border-2 border-(--line) object-cover"
              />
            ) : (
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[rgba(79,184,178,0.14)] text-2xl font-bold text-(--lagoon-deep)">
                {user.name?.charAt(0).toUpperCase() || 'U'}
              </div>
            )}
            <div className="text-center">
              <h1 className="text-lg font-semibold text-(--sea-ink)">
                {user.name}
              </h1>
              {user.email && (
                <p className="mt-0.5 text-sm text-(--sea-ink-soft)">
                  {user.email}
                </p>
              )}
            </div>
          </div>

          <div className="mb-6 space-y-3 rounded-xl border border-(--line) bg-(--surface) px-4 py-3 text-sm">
            <div className="flex justify-between">
              <span className="text-(--sea-ink-soft)">ID</span>
              <span className="font-mono text-xs text-(--sea-ink)">
                {user.id}
              </span>
            </div>
            {user.email && (
              <div className="flex justify-between">
                <span className="text-(--sea-ink-soft)">Email</span>
                <span className="text-(--sea-ink)">{user.email}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-(--sea-ink-soft)">Name</span>
              <span className="text-(--sea-ink)">{user.name}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              void authClient.signOut().then(() => navigate({ to: '/' }))
            }}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-(--line) bg-(--surface) px-5 py-3 text-sm font-semibold text-(--sea-ink) transition hover:-translate-y-0.5 hover:border-[rgba(23,58,64,0.35)] active:translate-y-0"
          >
            Sign out
          </button>
        </div>

        <p className="mt-6 text-center text-xs text-(--sea-ink-soft)">
          Powered by{' '}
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
  )
}
