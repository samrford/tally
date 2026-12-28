import { formatMoney } from '@/lib/currency'
import { formatDayMonth } from '@/lib/format'
import { useLanguage, useT } from '@/lib/language'
import type { GbpIdrRate } from '@/lib/rates'

// Shown under totals that mix currencies: which rate converted them, or why
// there are no totals yet.
export function ConversionNote({
  rate,
  isError,
}: {
  rate: GbpIdrRate | undefined
  isError: boolean
}) {
  const { language } = useLanguage()
  const t = useT()

  if (!rate) {
    return (
      <p className="text-xs text-muted-foreground">
        {isError ? t.currency.rateFailed : t.currency.rateLoading}
      </p>
    )
  }
  return (
    <p className="text-xs text-muted-foreground">
      {t.currency.convertedAt(
        formatMoney(rate.idrPerGbp * 100, 'IDR'),
        formatDayMonth(rate.date, language),
      )}
    </p>
  )
}
