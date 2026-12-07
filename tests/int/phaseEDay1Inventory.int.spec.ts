import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { drupalExportOnHand, inventoryDrupalExport } from '@/lib/drupalInventory'

describe('phase E day 1 inventory', () => {
  it('records a zero count because the export is absent', () => {
    const note = readFileSync('docs/phase-e-day-1-inventory.md', 'utf8')
    const count = inventoryDrupalExport(drupalExportOnHand)
    expect(note).toContain('The Drupal 8 export is not in hand.')
    expect(note).toContain('The listing count is 0.')
    expect(note).toContain('The public URL count is 0.')
    expect(note).toContain('No migrated row is loaded.')
    expect(count.present).toBe(false)
    expect(count.nodes).toBe(0)
    expect(count.users).toBe(0)
    expect(count.files).toBe(0)
    expect(count.aliases).toBe(0)
    expect(count.listings).toBe(0)
    expect(count.publicUrls).toBe(0)
  })
})
