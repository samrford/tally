import { describe, it, expect } from 'vitest'
import {
  amountInputAttrs,
  amountToInput,
  convert,
  flowCurrency,
  formatMoney,
  formatMoneyRounded,
  inputToAmount,
  sumIn,
} from './currency'

// Intl puts a non-breaking space between "Rp" and the number.
const NBSP = ' '

describe('formatMoney', () => {
  it('shows GBP with pence', () => {
    expect(formatMoney(123456, 'GBP')).toBe('£1,234.56')
  })

  it('shows IDR as whole rupiah with dots for thousands', () => {
    expect(formatMoney(150_000_000, 'IDR')).toBe(`Rp${NBSP}1.500.000`)
  })

  it('rounds IDR to the nearest rupiah', () => {
    expect(formatMoney(150_000_060, 'IDR')).toBe(`Rp${NBSP}1.500.001`)
  })
})

describe('formatMoneyRounded', () => {
  it('drops the pence from GBP', () => {
    expect(formatMoneyRounded(123456, 'GBP')).toBe('£1,235')
  })

  it('shows IDR the same as formatMoney', () => {
    expect(formatMoneyRounded(150_000_000, 'IDR')).toBe(`Rp${NBSP}1.500.000`)
  })
})

describe('flowCurrency', () => {
  it('treats entries saved before currencies existed as GBP', () => {
    expect(flowCurrency({})).toBe('GBP')
  })

  it("uses the entry's own currency", () => {
    expect(flowCurrency({ currency: 'IDR' })).toBe('IDR')
  })
})

describe('amount inputs', () => {
  it('shows GBP with two decimals', () => {
    expect(amountToInput(1250, 'GBP')).toBe('12.50')
  })

  it('shows IDR as whole rupiah', () => {
    expect(amountToInput(150_000_000, 'IDR')).toBe('1500000')
  })

  it('reads GBP into pence', () => {
    expect(inputToAmount('12.5', 'GBP')).toBe(1250)
  })

  it('reads IDR into whole rupiah', () => {
    expect(inputToAmount('1500000', 'IDR')).toBe(150_000_000)
  })

  it('reads dots in IDR as thousands separators', () => {
    expect(inputToAmount('25.000', 'IDR')).toBe(2_500_000)
    expect(inputToAmount('12.500', 'IDR')).toBe(1_250_000)
    expect(inputToAmount('1.500.000', 'IDR')).toBe(150_000_000)
  })
})

describe('rupiah input pattern', () => {
  // Browsers test a pattern against the whole value, with the v flag.
  function accepts(text: string, allowZero: boolean): boolean {
    const { pattern } = amountInputAttrs('IDR', allowZero, 'hint')
    return new RegExp(`^(?:${pattern})$`, 'v').test(text)
  }

  it.each(['7', '1500000', '12.500', '25.000', '1.500.000'])(
    'accepts %s',
    (text) => {
      expect(accepts(text, false)).toBe(true)
    },
  )

  it.each(['1.5', '1.5000', '15.00', '1,500', '01.000', 'Rp 1.500'])(
    'refuses %s',
    (text) => {
      expect(accepts(text, false)).toBe(false)
    },
  )

  it('refuses zero unless zero is allowed', () => {
    expect(accepts('0', false)).toBe(false)
    expect(accepts('0', true)).toBe(true)
  })
})

describe('convert', () => {
  const idrPerGbp = 23543

  it('leaves same-currency amounts alone', () => {
    expect(convert(1250, 'GBP', 'GBP', idrPerGbp)).toBe(1250)
    expect(convert(150_000_000, 'IDR', 'IDR', idrPerGbp)).toBe(150_000_000)
  })

  it('converts GBP to IDR', () => {
    // £10 → Rp 235.430
    expect(convert(1000, 'GBP', 'IDR', idrPerGbp)).toBe(23_543_000)
  })

  it('converts IDR to GBP, rounding to the penny', () => {
    // Rp 1.500.000 → £63.71
    expect(convert(150_000_000, 'IDR', 'GBP', idrPerGbp)).toBe(6371)
  })
})

describe('sumIn', () => {
  const idrPerGbp = 23543

  it('adds same-currency amounts without needing a rate', () => {
    const amounts = [
      { amount: 1000, currency: 'GBP' as const },
      { amount: 250, currency: 'GBP' as const },
    ]
    expect(sumIn('GBP', amounts, undefined)).toBe(1250)
  })

  it('converts the other currency before adding', () => {
    // £10 (Rp 235.430) + Rp 1.500.000
    const amounts = [
      { amount: 1000, currency: 'GBP' as const },
      { amount: 150_000_000, currency: 'IDR' as const },
    ]
    expect(sumIn('IDR', amounts, idrPerGbp)).toBe(173_543_000)
  })

  it('gives null when a conversion is needed but there is no rate', () => {
    const amounts = [{ amount: 1000, currency: 'GBP' as const }]
    expect(sumIn('IDR', amounts, undefined)).toBeNull()
  })
})
