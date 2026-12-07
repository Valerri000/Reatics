import { describe, expect, it } from 'vitest'

import { drupalExportOnHand, inventoryDrupalExport } from '@/lib/drupalInventory'

describe('drupal inventory', () => {
  it('counts an export and keeps a missing export at zero', () => {
    expect(inventoryDrupalExport(drupalExportOnHand)).toEqual({
      present: false,
      nodes: 0,
      users: 0,
      files: 0,
      aliases: 0,
      listings: 0,
      publicUrls: 0,
    })
    expect(
      inventoryDrupalExport({
        present: false,
        nodes: 9,
        users: 4,
        files: 8,
        aliases: 12,
        listings: 9,
        publicUrls: 12,
      }).listings,
    ).toBe(0)
    expect(
      inventoryDrupalExport({
        present: true,
        nodes: 9,
        users: 4,
        files: 8,
        aliases: 12,
        listings: 9,
        publicUrls: 12,
      }),
    ).toEqual({
      present: true,
      nodes: 9,
      users: 4,
      files: 8,
      aliases: 12,
      listings: 9,
      publicUrls: 12,
    })
  })
})
