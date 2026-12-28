import { describe, it, expect, vi } from 'vitest'
import { english } from '@/i18n/en'
import { indonesian } from '@/i18n/id'
import { frequencyLabel, recurringToPlain, type RecurringFlow } from './flows'

// flows.ts imports the API client, which needs Supabase env vars at load.
vi.mock('@/lib/api', () => ({ apiFetch: vi.fn() }))

const rent: RecurringFlow = {
  id: 'flow-1',
  createdAt: '2026-12-01T00:00:00Z',
  updatedAt: '2026-12-01T00:00:00Z',
  kind: 'recurring',
  direction: 'out',
  name: 'Rent',
  amount: 750_000_000,
  currency: 'IDR',
  category: 'rent',
  frequency: { period: 1, unit: 'month' },
  startDate: '2026-12-01',
  variable: true,
}

describe('recurringToPlain', () => {
  it('keeps the currency when swapping in new overrides', () => {
    expect(recurringToPlain(rent, { '2026-12': 720_000_000 })).toEqual({
      kind: 'recurring',
      direction: 'out',
      name: 'Rent',
      amount: 750_000_000,
      currency: 'IDR',
      category: 'rent',
      frequency: { period: 1, unit: 'month' },
      startDate: '2026-12-01',
      variable: true,
      overrides: { '2026-12': 720_000_000 },
    })
  })

  it('adds no currency to entries saved before currencies existed', () => {
    const legacy: RecurringFlow = { ...rent, currency: undefined }
    expect('currency' in recurringToPlain(legacy)).toBe(false)
  })
})

describe('frequencyLabel', () => {
  const en = english.frequency
  const id = indonesian.frequency

  it('names common frequencies', () => {
    expect(frequencyLabel({ period: 1, unit: 'week' }, en)).toBe('Weekly')
    expect(frequencyLabel({ period: 2, unit: 'week' }, en)).toBe('Fortnightly')
    expect(frequencyLabel({ period: 1, unit: 'month' }, en)).toBe('Monthly')
    expect(frequencyLabel({ period: 12, unit: 'month' }, en)).toBe('Yearly')
  })

  it('counts out other frequencies', () => {
    expect(frequencyLabel({ period: 3, unit: 'week' }, en)).toBe('Every 3 weeks')
    expect(frequencyLabel({ period: 6, unit: 'month' }, en)).toBe(
      'Every 6 months',
    )
  })

  it('uses the words of the UI language', () => {
    expect(frequencyLabel({ period: 2, unit: 'week' }, id)).toBe('Dua mingguan')
    expect(frequencyLabel({ period: 3, unit: 'month' }, id)).toBe(
      'Setiap 3 bulan',
    )
  })
})
