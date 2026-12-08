import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { migratedBrokerListed } from '@/lib/drupalDirectory'

describe('phase E day 2 directory', () => {
  it('records the directory hold', () => {
    const note = readFileSync('docs/phase-e-day-2-directory.md', 'utf8')
    expect(note).toContain('stays out of the public directory until a DRE number is validated')
    expect(note).toContain('Carrying a DRE number across is not validation.')
    expect(migratedBrokerListed({ mail: 'broker@example.com', roles: ['broker'], dre: '01234567' })).toBe(false)
  })
})
