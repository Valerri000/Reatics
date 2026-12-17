import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('phase E day 9 rollback note', () => {
  it('records the rollback window and the Drupal hold', () => {
    const note = readFileSync('docs/phase-e-day-9-rollback.md', 'utf8')
    expect(note).toContain('14 days')
    expect(note).toContain('That launch is not accepted.')
    expect(note).toContain('Production DNS is not changed.')
    expect(note).toContain('Drupal stays in place until you approve shutdown.')
  })
})
