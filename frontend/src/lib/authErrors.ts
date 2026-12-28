import type { AuthErrorMessages } from '@/i18n/en'

// What to show for a Supabase auth error: the UI language's translation of
// its code if it has one, else Supabase's own message, which is in English.
export function authErrorMessage(
  error: { code?: string; message: string },
  translations: AuthErrorMessages,
): string {
  const translated = error.code ? translations[error.code] : undefined
  return translated ?? error.message
}
