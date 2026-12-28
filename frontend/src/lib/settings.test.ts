import { beforeEach, describe, it, expect, vi } from 'vitest'
import { apiFetch, ApiError } from '@/lib/api'
import { encryptJSON, generateAndWrapDek, importDek } from '@/lib/crypto'
import { DEFAULT_SETTINGS, fetchSettings } from './settings'

vi.mock('@/lib/api', () => {
  class ApiError extends Error {
    status: number
    constructor(status: number, body: string, endpoint: string) {
      super(`API ${status} on ${endpoint}: ${body}`)
      this.status = status
    }
  }
  return { apiFetch: vi.fn(), ApiError }
})

async function makeDek(): Promise<CryptoKey> {
  const { dekBytes } = await generateAndWrapDek('passphrase-12345')
  return importDek(dekBytes)
}

beforeEach(() => {
  vi.mocked(apiFetch).mockReset()
})

describe('fetchSettings', () => {
  it('gives the defaults to someone who has never saved settings', async () => {
    vi.mocked(apiFetch).mockRejectedValue(
      new ApiError(404, 'settings not found', '/v1/me/settings'),
    )
    expect(await fetchSettings(await makeDek())).toEqual(DEFAULT_SETTINGS)
  })

  it('decrypts saved settings', async () => {
    const dek = await makeDek()
    const ciphertext = await encryptJSON({ mainCurrency: 'IDR' }, dek)
    vi.mocked(apiFetch).mockResolvedValue({ ciphertext, updated_at: '' })
    expect(await fetchSettings(dek)).toEqual({ mainCurrency: 'IDR' })
  })

  it('fills fields missing from saved settings with their defaults', async () => {
    const dek = await makeDek()
    const ciphertext = await encryptJSON({}, dek)
    vi.mocked(apiFetch).mockResolvedValue({ ciphertext, updated_at: '' })
    expect(await fetchSettings(dek)).toEqual(DEFAULT_SETTINGS)
  })

  it('passes on other API errors', async () => {
    vi.mocked(apiFetch).mockRejectedValue(
      new ApiError(500, 'internal error', '/v1/me/settings'),
    )
    await expect(fetchSettings(await makeDek())).rejects.toThrow('500')
  })
})
