import { describe, expect, it } from 'vitest'

import { californiaState, leaseToolsOpen } from '@/lib/leaseScope'

describe('lease scope', () => {
  it('opens lease tools only for an approved California lease listing', () => {
    expect(californiaState('CA')).toBe(true)
    expect(californiaState('California')).toBe(true)
    expect(californiaState('NV')).toBe(false)
    expect(leaseToolsOpen({ kind: 'lease', state: 'CA', approved: true })).toBe(true)
    expect(leaseToolsOpen({ kind: 'sale', state: 'CA', approved: true })).toBe(false)
    expect(leaseToolsOpen({ kind: 'coworking', state: 'CA', approved: true })).toBe(false)
    expect(leaseToolsOpen({ kind: 'lease', state: 'NV', approved: true })).toBe(false)
    expect(leaseToolsOpen({ kind: 'lease', state: 'CA', approved: false })).toBe(false)
  })
})
