// Shared formatting helpers — keep currency display + date encoding
// consistent across the app. Money is integer minor units (see currency.ts).

import { format, type Locale } from 'date-fns'
import { id } from 'date-fns/locale'
import { formatMoney, formatMoneyRounded } from '@/lib/currency'
import type { Language } from '@/lib/language'

export const formatGBP = (pence: number): string => formatMoney(pence, 'GBP')

// For places where decimals are noise (e.g. annual /yr labels next to a
// monthly figure that already shows the precise amount).
export const formatGBPRounded = (pence: number): string =>
  formatMoneyRounded(pence, 'GBP')

// Local-date YYYY-MM-DD for "today". Avoids UTC-vs-local off-by-one when
// using ISO timestamps near midnight.
export function todayISO(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate(),
  ).padStart(2, '0')}`
}

// date-fns locale for each UI language. English keeps date-fns' default.
const DATE_LOCALES: Record<Language, Locale | undefined> = {
  en: undefined,
  id,
}

// 'YYYY-MM-DD', or 'YYYY-MM' for the 1st, as a local date so the day shown
// is the day stored.
function parseLocalDate(s: string): Date {
  const [y, m, d = 1] = s.split('-').map(Number)
  return new Date(y, m - 1, d)
}

// "December 2026" for '2026-12'.
export function formatMonth(ym: string, language: Language): string {
  return format(parseLocalDate(ym), 'MMMM yyyy', {
    locale: DATE_LOCALES[language],
  })
}

// "17 Aug 2026" for '2026-08-17'.
export function formatDate(ymd: string, language: Language): string {
  return format(parseLocalDate(ymd), 'd MMM yyyy', {
    locale: DATE_LOCALES[language],
  })
}

// "17 Aug" for '2026-08-17'.
export function formatDayMonth(ymd: string, language: Language): string {
  return format(parseLocalDate(ymd), 'd MMM', {
    locale: DATE_LOCALES[language],
  })
}

// "Jan" to "Dec".
export function shortMonthNames(language: Language): string[] {
  return Array.from({ length: 12 }, (_, i) =>
    format(new Date(2000, i, 1), 'MMM', { locale: DATE_LOCALES[language] }),
  )
}
