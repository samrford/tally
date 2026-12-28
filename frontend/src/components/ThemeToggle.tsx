import { Moon, Sun, Monitor } from 'lucide-react'
import { useTheme } from '@/lib/theme'
import { useT } from '@/lib/language'
import { Button } from '@/components/ui/button'

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const t = useT()

  const next = theme === 'light' ? 'dark' : theme === 'dark' ? 'system' : 'light'
  const Icon = theme === 'light' ? Sun : theme === 'dark' ? Moon : Monitor
  const label =
    theme === 'light'
      ? t.theme.light
      : theme === 'dark'
        ? t.theme.dark
        : t.theme.system

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(next)}
      aria-label={t.theme.switch(label)}
      title={t.theme.current(label)}
    >
      <Icon className="h-4 w-4" />
    </Button>
  )
}
