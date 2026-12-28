import { describe, it, expect } from 'vitest'
import { english } from '@/i18n/en'
import { indonesian } from '@/i18n/id'
import { authErrorMessage } from './authErrors'

const wrongPassword = {
  code: 'invalid_credentials',
  message: 'Invalid login credentials',
}

describe('authErrorMessage', () => {
  it('translates a known error code', () => {
    expect(authErrorMessage(wrongPassword, indonesian.authErrors)).toBe(
      'Email atau kata sandi salah.',
    )
  })

  it("shows Supabase's message for a code with no translation", () => {
    const error = { code: 'hook_timeout', message: 'Hook timed out' }
    expect(authErrorMessage(error, indonesian.authErrors)).toBe(
      'Hook timed out',
    )
  })

  it("shows Supabase's message for an error with no code", () => {
    const error = { message: 'Network error' }
    expect(authErrorMessage(error, indonesian.authErrors)).toBe(
      'Network error',
    )
  })

  it("keeps Supabase's own English in English", () => {
    expect(authErrorMessage(wrongPassword, english.authErrors)).toBe(
      'Invalid login credentials',
    )
  })
})
