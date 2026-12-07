import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { importGate, phaseDReviewAccepted } from '@/lib/phaseEReviewGate'

describe('phase E day 1 gate', () => {
  it('files the empty correction list before any import', () => {
    const note = readFileSync('docs/phase-e-day-1-gate.md', 'utf8')
    expect(note).toContain('No change from Vee was recorded.')
    expect(note).toContain('The correction list is empty.')
    expect(note).toContain('No Drupal row is loaded by this gate.')
    expect(phaseDReviewAccepted()).toBe(true)
    expect(importGate().open).toBe(true)
  })
})
