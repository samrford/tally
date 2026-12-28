import { describe, it, expect } from 'vitest'
import {
  formatDate,
  formatDayMonth,
  formatMonth,
  shortMonthNames,
} from './format'

describe('formatMonth', () => {
  it('names the month in the UI language', () => {
    expect(formatMonth('2026-12', 'en')).toBe('December 2026')
    expect(formatMonth('2026-12', 'id')).toBe('Desember 2026')
  })
})

describe('formatDate', () => {
  it('writes the date in the UI language', () => {
    expect(formatDate('2026-08-17', 'en')).toBe('17 Aug 2026')
    expect(formatDate('2026-08-17', 'id')).toBe('17 Agt 2026')
  })

  it('keeps the stored day at the end of a month', () => {
    expect(formatDate('2026-01-31', 'en')).toBe('31 Jan 2026')
  })
})

describe('formatDayMonth', () => {
  it('writes the day and month in the UI language', () => {
    expect(formatDayMonth('2026-05-05', 'en')).toBe('5 May')
    expect(formatDayMonth('2026-05-05', 'id')).toBe('5 Mei')
  })
})

describe('shortMonthNames', () => {
  it('lists the months in order', () => {
    expect(shortMonthNames('en')).toEqual([
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
    ])
    expect(shortMonthNames('id')).toEqual([
      'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
      'Jul', 'Agt', 'Sep', 'Okt', 'Nov', 'Des',
    ])
  })
})
