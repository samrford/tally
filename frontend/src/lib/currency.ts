// Currencies Tally supports, and how their amounts are shown and typed.
// Every amount is stored as an integer count of the currency's minor unit,
// 1/100 of it as ISO 4217 defines: pence for GBP, sen for IDR. Rupiah are
// always shown and entered as whole numbers.

export const CURRENCIES = ['GBP', 'IDR'] as const
export type Currency = (typeof CURRENCIES)[number]

const SYMBOLS: Record<Currency, string> = {
  GBP: '£',
  IDR: 'Rp',
}

const FORMATTERS: Record<Currency, Intl.NumberFormat> = {
  GBP: new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }),
  IDR: new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }),
}

const ROUNDED_FORMATTERS: Record<Currency, Intl.NumberFormat> = {
  GBP: new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    maximumFractionDigits: 0,
  }),
  IDR: FORMATTERS.IDR,
}

export function formatMoney(amount: number, currency: Currency): string {
  return FORMATTERS[currency].format(amount / 100)
}

// Like formatMoney, without the pence. Rupiah have no decimals to drop.
export function formatMoneyRounded(amount: number, currency: Currency): string {
  return ROUNDED_FORMATTERS[currency].format(amount / 100)
}

export function currencySymbol(currency: Currency): string {
  return SYMBOLS[currency]
}

// Entries saved before currencies existed have no currency field; they're all GBP.
export function flowCurrency(flow: { currency?: Currency }): Currency {
  return flow.currency ?? 'GBP'
}

// Text for an amount input: "12.50" for GBP, "1500000" for IDR.
export function amountToInput(amount: number, currency: Currency): string {
  if (currency === 'IDR') {
    return String(Math.round(amount / 100))
  }
  return (amount / 100).toFixed(2)
}

// Whole rupiah as people type them: plain digits ("1500000") or with dots
// between groups of three ("1.500.000"). No leading zero, so never zero.
const RUPIAH_PATTERN = '[1-9][0-9]*|[1-9][0-9]{0,2}(\\.[0-9]{3})+'

// Attributes for an amount <input>. Rupiah get a text input checked by
// RUPIAH_PATTERN, because a number input empties "1.500.000", and
// `rupiahHint` (t.currency.rupiahHint) to say what it takes.
export function amountInputAttrs(
  currency: Currency,
  allowZero: boolean,
  rupiahHint: string,
): {
  type: 'text' | 'number'
  inputMode: 'numeric' | 'decimal'
  placeholder: string
  pattern?: string
  title?: string
  step?: string
  min?: string
} {
  if (currency === 'IDR') {
    return {
      type: 'text',
      inputMode: 'numeric',
      placeholder: '0',
      pattern: allowZero ? `0|${RUPIAH_PATTERN}` : RUPIAH_PATTERN,
      title: rupiahHint,
    }
  }
  return {
    type: 'number',
    inputMode: 'decimal',
    placeholder: '0.00',
    step: '0.01',
    min: allowZero ? '0' : '0.01',
  }
}

// Amount input text to stored minor units. Rupiah are whole numbers, so a
// "." in them is a thousands separator: "25.000" is Rp 25.000.
export function inputToAmount(text: string, currency: Currency): number {
  if (currency === 'IDR') {
    const rupiah = parseFloat(text.replaceAll('.', ''))
    return Math.round(rupiah) * 100
  }
  return Math.round(parseFloat(text) * 100)
}

// Converts between the two currencies at `idrPerGbp` rupiah to the pound.
// Both are stored in 1/100 units, so the rate applies to them directly.
export function convert(
  amount: number,
  from: Currency,
  to: Currency,
  idrPerGbp: number,
): number {
  if (from === to) {
    return amount
  }
  if (from === 'GBP') {
    return Math.round(amount * idrPerGbp)
  }
  return Math.round(amount / idrPerGbp)
}

export interface MoneyAmount {
  amount: number
  currency: Currency
}

// Adds up amounts in either currency, converted into `to`. Null when one
// needs converting and there's no rate yet.
export function sumIn(
  to: Currency,
  amounts: MoneyAmount[],
  idrPerGbp: number | undefined,
): number | null {
  let total = 0
  for (const { amount, currency } of amounts) {
    if (currency === to) {
      total += amount
    } else if (idrPerGbp === undefined) {
      return null
    } else {
      total += convert(amount, currency, to, idrPerGbp)
    }
  }
  return total
}
