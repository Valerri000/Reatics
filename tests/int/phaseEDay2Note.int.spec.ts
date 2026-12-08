import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { phaseEDay2Check } from '@/lib/phaseEDay2'

describe('phase E day 2 note', () => {
  it('matches the map and the empty write', () => {
    const note = readFileSync('docs/phase-e-day-2.md', 'utf8')
    const check = phaseEDay2Check()
    expect(note).toContain('address, photos, type, price, size, and status')
    expect(note).toContain('The Drupal password is not copied.')
    expect(note).toContain('waits until the mailbox is connected')
    expect(note).toContain('stays out of the directory until a DRE number is validated')
    expect(note).toContain('Nothing from the import is marked correct for the public index.')
    expect(note).toContain('no row was written into search')
    expect(note).toContain('201 N Brand Blvd')
    expect(note).toContain('one column')
    expect(note).toContain('two columns')
    expect(check.passwordCopied).toBe(false)
    expect(check.loaded).toBe(0)
    expect(check.indexed).toBe(false)
    expect(check.matchesPhaseC).toBe(true)
  })
})
