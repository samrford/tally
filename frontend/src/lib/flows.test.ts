import { describe, it, expect, vi } from 'vitest'
import { recurringToPlain, type RecurringFlow } from './flows'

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
