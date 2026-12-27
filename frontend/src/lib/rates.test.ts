import { afterEach, describe, it, expect, vi } from 'vitest'
import { fetchGbpIdrRate, readStoredRate, storeRate } from './rates'

function stubFetch(ok: boolean, body: unknown, status = 200) {
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => ({ ok, status, json: async () => body })),
  )
}

afterEach(() => {
  vi.unstubAllGlobals()
  localStorage.clear()
})

describe('fetchGbpIdrRate', () => {
  it('reads the ECB rate and its date', async () => {
    stubFetch(true, {
      amount: 1,
      base: 'GBP',
      date: '2026-12-24',
      rates: { IDR: 23543 },
    })
    const rate = await fetchGbpIdrRate()
    expect(rate.idrPerGbp).toBe(23543)
    expect(rate.date).toBe('2026-12-24')
  })

  it('fails when the request fails', async () => {
    stubFetch(false, {}, 503)
    await expect(fetchGbpIdrRate()).rejects.toThrow('503')
  })

  it('fails when the response has no IDR rate', async () => {
    stubFetch(true, { date: '2026-12-24', rates: {} })
    await expect(fetchGbpIdrRate()).rejects.toThrow('no GBP/IDR rate')
  })
})

describe('stored rate', () => {
  it('is empty until a rate is stored', () => {
    expect(readStoredRate()).toBeUndefined()
  })

  it('reads back the rate that was stored', () => {
    const rate = { idrPerGbp: 23543, date: '2026-12-24', fetchedAt: 1000 }
    storeRate(rate)
    expect(readStoredRate()).toEqual(rate)
  })
})
