import { describe, it, expect } from 'vitest'
import { initialLanguage } from './language'

describe('initialLanguage', () => {
  it('uses the saved choice over the browser language', () => {
    expect(initialLanguage('en', ['id-ID'])).toBe('en')
    expect(initialLanguage('id', ['en-GB'])).toBe('id')
  })

  it('follows an Indonesian browser when nothing is saved', () => {
    expect(initialLanguage(null, ['id-ID', 'en-US'])).toBe('id')
    expect(initialLanguage(null, ['id'])).toBe('id')
  })

  it('treats the old Android code "in" as Indonesian', () => {
    expect(initialLanguage(null, ['in-ID'])).toBe('id')
  })

  it('takes the first browser language Tally has', () => {
    expect(initialLanguage(null, ['fr-FR', 'id-ID'])).toBe('id')
    expect(initialLanguage(null, ['en-GB', 'id-ID'])).toBe('en')
  })

  it('falls back to English', () => {
    expect(initialLanguage(null, ['fr-FR', 'de'])).toBe('en')
    expect(initialLanguage(null, [])).toBe('en')
  })

  it('ignores a saved value that is not a language', () => {
    expect(initialLanguage('klingon', ['id-ID'])).toBe('id')
  })
})
