// Live GBP/IDR exchange rate: the European Central Bank's daily reference
// rate, via the free Frankfurter API (no key, nothing about the user sent).
// The last rate fetched is kept in localStorage so totals still convert
// offline or when the API is down.

import { useQuery } from '@tanstack/react-query'

const RATE_URL = 'https://api.frankfurter.dev/v1/latest?base=GBP&symbols=IDR'
const STORAGE_KEY = 'tally-gbp-idr-rate'

// The ECB publishes once per working day, so a few hours' staleness is fine.
const STALE_AFTER_MS = 6 * 60 * 60 * 1000

export interface GbpIdrRate {
  idrPerGbp: number
  date: string // ECB reference date, YYYY-MM-DD
  fetchedAt: number // epoch ms
}

interface FrankfurterResponse {
  date: string
  rates: { IDR?: number }
}

export async function fetchGbpIdrRate(): Promise<GbpIdrRate> {
  const res = await fetch(RATE_URL)
  if (!res.ok) {
    throw new Error(`Exchange rate request failed (${res.status})`)
  }
  const body = (await res.json()) as FrankfurterResponse
  const idrPerGbp = body.rates.IDR
  if (typeof idrPerGbp !== 'number' || idrPerGbp <= 0) {
    throw new Error('Exchange rate response has no GBP/IDR rate')
  }
  return { idrPerGbp, date: body.date, fetchedAt: Date.now() }
}

export function storeRate(rate: GbpIdrRate): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(rate))
}

export function readStoredRate(): GbpIdrRate | undefined {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored === null) {
    return undefined
  }
  return JSON.parse(stored) as GbpIdrRate
}

// Starts from the stored rate, if there is one, and refreshes it once it's
// stale. A failed refresh leaves the stored rate in `data`. Only fetches
// while `needed`, so someone who never mixes currencies never calls the API.
export function useGbpIdrRate(needed: boolean) {
  return useQuery({
    queryKey: ['gbpIdrRate'],
    enabled: needed,
    queryFn: async () => {
      const rate = await fetchGbpIdrRate()
      storeRate(rate)
      return rate
    },
    initialData: readStoredRate,
    initialDataUpdatedAt: () => readStoredRate()?.fetchedAt,
    staleTime: STALE_AFTER_MS,
  })
}
