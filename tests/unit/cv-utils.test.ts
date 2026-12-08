import { describe, expect, it } from 'vitest'
import { formatDuration, formatMonth, formatPeriod, monthsBetween } from '~/utils/cv'

describe('CV — périodes', () => {
  it('formate un mois', () => {
    expect(formatMonth('2023-10')).toBe('oct. 2023')
  })
  it('compte les mois bornes incluses, comme LinkedIn', () => {
    expect(monthsBetween('2021-07', '2023-10')).toBe(28)
    expect(monthsBetween('2009-09', '2010-09')).toBe(13)
  })
  it('formate une durée', () => {
    expect(formatDuration(28)).toBe('2 ans 4 mois')
    expect(formatDuration(12)).toBe('1 an')
    expect(formatDuration(6)).toBe('6 mois')
  })
  it('un poste en cours se termine aujourd\'hui', () => {
    expect(formatPeriod('2023-10', undefined, new Date(2026, 11, 8))).toBe('oct. 2023 – aujourd\'hui · 3 ans 3 mois')
  })
})
