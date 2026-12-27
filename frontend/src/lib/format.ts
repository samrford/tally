// Shared formatting helpers — keep currency display + date encoding
// consistent across the app. Money is integer minor units (see currency.ts).

import { formatMoney, formatMoneyRounded } from '@/lib/currency'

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
