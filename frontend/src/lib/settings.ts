// Per-user settings, encrypted with the user's key like flows, so the server
// only ever stores ciphertext. One blob per user at /v1/me/settings.

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiFetch, ApiError } from '@/lib/api'
import { decryptJSON, encryptJSON } from '@/lib/crypto'
import type { Currency } from '@/lib/currency'

export interface Settings {
  mainCurrency: Currency // totals are shown in this
}

// What someone gets before they've saved any settings. Saved settings are
// laid over these, so a field added later falls back to its default.
export const DEFAULT_SETTINGS: Settings = {
  mainCurrency: 'GBP',
}

interface SettingsAPI {
  ciphertext: string
  updated_at: string
}

const QUERY_KEY = ['settings'] as const

export async function fetchSettings(dek: CryptoKey): Promise<Settings> {
  let row: SettingsAPI
  try {
    row = await apiFetch<SettingsAPI>('/v1/me/settings')
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) {
      return DEFAULT_SETTINGS
    }
    throw err
  }
  const saved = await decryptJSON<Partial<Settings>>(row.ciphertext, dek)
  return { ...DEFAULT_SETTINGS, ...saved }
}

export function useSettings(dek: CryptoKey | null) {
  return useQuery({
    queryKey: QUERY_KEY,
    enabled: dek !== null,
    queryFn: () => {
      if (!dek) throw new Error('Locked')
      return fetchSettings(dek)
    },
  })
}

export function useSaveSettings(dek: CryptoKey | null) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (settings: Settings) => {
      if (!dek) throw new Error('Locked')
      const ciphertext = await encryptJSON(settings, dek)
      await apiFetch<SettingsAPI>('/v1/me/settings', {
        method: 'PUT',
        body: JSON.stringify({ ciphertext }),
      })
      return settings
    },
    onSuccess: (settings) => qc.setQueryData(QUERY_KEY, settings),
  })
}
