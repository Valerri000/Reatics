import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { cardNumberStored } from '@/lib/securityCards'

describe('phase E day 6 cards note', () => {
  it('records that a card number is not stored', () => {
    const note = readFileSync('docs/phase-e-day-6-cards.md', 'utf8')
    expect(note).toContain('There is no card number field.')
    expect(note).toContain('A card number is not stored.')
    expect(cardNumberStored()).toBe(false)
  })
})
