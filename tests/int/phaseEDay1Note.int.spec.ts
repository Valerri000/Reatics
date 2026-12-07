import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { phaseEDay1Check } from '@/lib/phaseEDay1'

describe('phase E day 1 note', () => {
  it('matches the inventory and the draft hold', () => {
    const note = readFileSync('docs/phase-e-day-1.md', 'utf8')
    const check = phaseEDay1Check()
    expect(note).toContain('https://18.118.84.127')
    expect(note).toContain('https://18.118.84.127/admin')
    expect(note).toContain('Review-day9-shell')
    expect(note).toContain('No change from Vee was recorded.')
    expect(note).toContain('The Drupal 8 export is not in hand.')
    expect(note).toContain('The listing count is 0.')
    expect(note).toContain('The public URL count is 0.')
    expect(note).toContain('No migrated row is loaded into search.')
    expect(note).toContain('stays a draft until the batch is approved')
    expect(note).toContain('/glendale')
    expect(note).toContain('/listings/201-n-brand')
    expect(note).toContain('/map?city=Glendale')
    expect(note).toContain('This check is against the local revision.')
    expect(note).toContain('The AWS host serves it after that build.')
    expect(check.loaded).toBe(0)
    expect(check.searchable).toBe(false)
    expect(check.exportPresent).toBe(false)
    expect(check.stops).toBe(0)
  })
})
