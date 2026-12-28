import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { Loader2 } from 'lucide-react'
import type { AuthError } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase'
import { safeNext } from '@/lib/routeGuards'
import { useT } from '@/lib/language'
import { authErrorMessage } from '@/lib/authErrors'

export const Route = createFileRoute('/auth/callback')({
  validateSearch: (search): { next?: string } => ({
    next: safeNext(search.next),
  }),
  component: AuthCallbackPage,
})

function AuthCallbackPage() {
  const navigate = useNavigate()
  const { next } = Route.useSearch()
  const target = next ?? '/'
  const t = useT()
  // What went wrong. It becomes text only when shown, in the UI language.
  const [error, setError] = useState<AuthError | 'timeout' | null>(null)

  useEffect(() => {
    let cancelled = false

    // Listen for SIGNED_IN explicitly so we navigate exactly when the PKCE
    // code exchange lands, not earlier
    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      console.log('[auth/callback] event:', event, 'hasSession:', !!session)
      if (cancelled) return
      if (event === 'SIGNED_IN' && session) {
        navigate({ to: target })
      }
    })

    // Also probe immediately — if the SDK already exchanged the code before
    // we mounted (detectSessionInUrl runs eagerly), navigate now.
    supabase.auth.getSession().then(({ data, error }) => {
      console.log('[auth/callback] getSession:', {
        hasSession: !!data.session,
        error: error?.message,
      })
      if (cancelled) return
      if (error) {
        setError(error)
        return
      }
      if (data.session) {
        navigate({ to: target })
      }
    })

    // Hard timeout so we don't spin forever — surface a useful error instead.
    const timer = window.setTimeout(() => {
      if (cancelled) return
      setError('timeout')
    }, 8000)

    return () => {
      cancelled = true
      sub.subscription.unsubscribe()
      window.clearTimeout(timer)
    }
  }, [navigate, target])

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-md text-center space-y-3">
          <p className="text-destructive font-semibold">
            {t.authCallback.failed}
          </p>
          <p className="text-sm text-muted-foreground">
            {error === 'timeout'
              ? t.authCallback.timeout
              : authErrorMessage(error, t.authErrors)}
          </p>
          <button
            onClick={() => navigate({ to: '/login' })}
            className="text-primary underline text-sm"
          >
            {t.authCallback.backToLogin}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
    </div>
  )
}
