import { describe, expect, it } from 'vitest'

import { mapDrupalRole } from '@/lib/drupalRole'

describe('drupal role', () => {
  it('maps Drupal roles onto the five account roles', () => {
    expect(mapDrupalRole(['authenticated'])).toBe('space-seeker')
    expect(mapDrupalRole(['broker'])).toBe('broker')
    expect(mapDrupalRole(['landlord'])).toBe('owner')
    expect(mapDrupalRole(['broker', 'owner'])).toBe('broker-owner')
    expect(mapDrupalRole(['Coworking provider'])).toBe('coworking')
  })
})
