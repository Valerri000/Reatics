import { describe, expect, it } from 'vitest'

import { importGate, phaseDReviewAccepted, phaseDReviewRecord } from '@/lib/phaseEReviewGate'

describe('phase E review gate', () => {
  it('opens the inventory only when the Phase D correction list is empty', () => {
    expect(phaseDReviewRecord.corrections).toEqual([])
    expect(phaseDReviewAccepted()).toBe(true)
    expect(importGate()).toEqual({ open: true, reason: 'clear' })
    expect(importGate({ walked: false, corrections: [] })).toEqual({ open: false, reason: 'review' })
    expect(importGate({ walked: true, corrections: ['Move the wizard.'] })).toEqual({ open: false, reason: 'correction' })
  })
})
