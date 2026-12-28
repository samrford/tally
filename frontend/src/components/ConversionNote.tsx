import { formatMoney } from '@/lib/currency'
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
  if (!rate) {
    return (
      <p className="text-xs text-muted-foreground">
        {isError
          ? "Couldn't get an exchange rate, so totals can't be shown yet."
          : 'Getting the exchange rate…'}
      </p>
    )
  }
  return (
    <p className="text-xs text-muted-foreground">
      Converted at £1 = {formatMoney(rate.idrPerGbp * 100, 'IDR')} (ECB,{' '}
      {prettyRateDate(rate.date)})
    </p>
  )
}

function prettyRateDate(ymd: string): string {
  const [y, m, d] = ymd.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  })
}
