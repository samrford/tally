import {
  createFileRoute,
  redirect,
  useNavigate,
  Link,
} from '@tanstack/react-router'
import { useState, type FormEvent } from 'react'
import { Loader2, Mail, Lock } from 'lucide-react'
import toast from 'react-hot-toast'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ThemeToggle } from '@/components/ThemeToggle'
import { LanguagePicker } from '@/components/LanguagePicker'
import { PageBackdrop } from '@/components/PageBackdrop'
import {
  GoogleIcon,
  DiscordIcon,
  GithubIcon,
} from '@/components/OAuthIcons'
import { supabase } from '@/lib/supabase'
import { safeNext } from '@/lib/routeGuards'
import { useT } from '@/lib/language'
import { authErrorMessage } from '@/lib/authErrors'

export const Route = createFileRoute('/login')({
  validateSearch: (search): { next?: string } => ({
    next: safeNext(search.next),
  }),
  beforeLoad: ({ context, search }) => {
    if (context.auth.user) {
      throw redirect({ to: search.next ?? '/' })
    }
  },
  component: LoginPage,
})

type Provider = 'google' | 'discord' | 'github'

function LoginPage() {
  const navigate = useNavigate()
  const { next } = Route.useSearch()
  const t = useT()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [socialLoading, setSocialLoading] = useState<Provider | null>(null)

  const handleEmailLogin = async (e: FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      toast.error(authErrorMessage(error, t.authErrors))
      setIsLoading(false)
      return
    }
    navigate({ to: next ?? '/' })
  }

  const handleSocialLogin = async (provider: Provider) => {
    setSocialLoading(provider)

    // Preserve ?next= across the OAuth round-trip via the redirect URL.
    const redirectTo = next
      ? `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`
      : `${window.location.origin}/auth/callback`

    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: { redirectTo },
    })

    if (error) {
      toast.error(authErrorMessage(error, t.authErrors))
      setSocialLoading(null)
    }
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-4 relative overflow-hidden">
      <PageBackdrop variant="auth" />

      <div className="absolute top-4 right-4 z-10 flex gap-2">
        <LanguagePicker />
        <ThemeToggle />
      </div>

      <img
        src="/talllylogotexttransp.png"
        alt="Tally"
        className="h-28 w-auto object-contain shrink-0 relative z-10"
      />

      <Card className="w-full max-w-md relative z-10">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl text-center">
            {t.login.title}
          </CardTitle>
          <CardDescription className="text-center">
            {t.login.description}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Button
              variant="outline"
              className="w-full"
              onClick={() => handleSocialLogin('google')}
              disabled={!!socialLoading}
            >
              {socialLoading === 'google' ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <GoogleIcon className="mr-2 h-4 w-4" />
              )}
              {t.authForm.continueWith('Google')}
            </Button>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => handleSocialLogin('discord')}
              disabled={!!socialLoading}
            >
              {socialLoading === 'discord' ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <DiscordIcon className="mr-2 h-4 w-4" />
              )}
              {t.authForm.continueWith('Discord')}
            </Button>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => handleSocialLogin('github')}
              disabled={!!socialLoading}
            >
              {socialLoading === 'github' ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <GithubIcon className="mr-2 h-4 w-4" />
              )}
              {t.authForm.continueWith('GitHub')}
            </Button>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">
                {t.authForm.orWithEmail}
              </span>
            </div>
          </div>

          <form onSubmit={handleEmailLogin} className="space-y-3">
            <div className="space-y-1">
              <Label htmlFor="email">{t.authForm.email}</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.authForm.emailPlaceholder}
                  required
                  className="pl-9"
                />
              </div>
            </div>
            <div className="space-y-1">
              <Label htmlFor="password">{t.authForm.password}</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="pl-9"
                />
              </div>
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {t.login.submit}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground">
            {t.login.noAccount}{' '}
            <Link to="/signup" className="text-primary hover:underline">
              {t.login.signUp}
            </Link>
          </p>
        </CardContent>
      </Card>
    </main>
  )
}
