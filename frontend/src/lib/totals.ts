// Totals in the person's main currency: reads their settings, and fetches
// the exchange rate only when some amount is in the other currency.

import { formatMoney, sumIn, type MoneyAmount } from '@/lib/currency'
import { useGbpIdrRate } from '@/lib/rates'
import { useSettings } from '@/lib/settings'

// `amounts` is everything the page will total, so we know up front whether
// any of it needs converting.
export function useTotalsInMainCurrency(
  dek: CryptoKey | null,
  amounts: MoneyAmount[],
) {
  const { data: settings } = useSettings(dek)
  const mainCurrency = settings?.mainCurrency
  const needsRate =
    mainCurrency !== undefined &&
    amounts.some((a) => a.currency !== mainCurrency)
  const rate = useGbpIdrRate(needsRate)

  // Null until the settings, and any rate needed, have loaded.
  const totalIn = (subset: MoneyAmount[]): number | null => {
    if (mainCurrency === undefined) {
      return null
    }
    return sumIn(mainCurrency, subset, rate.data?.idrPerGbp)
  }

  const formatTotal = (total: number | null): string => {
    if (total === null || mainCurrency === undefined) {
      return '—'
    }
    return formatMoney(total, mainCurrency)
  }

  return { mainCurrency, needsRate, rate, totalIn, formatTotal }
}
