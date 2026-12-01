import { describe, expect, it } from 'vitest'

import { helpSlotFile, helpVideoSlots } from '@/lib/helpSlots'

describe('help video slots', () => {
  it('keeps every slot empty until a file arrives', () => {
    expect(helpVideoSlots.map((slot) => slot.title)).toEqual(['Search', 'Favorites', 'Brokers'])
    expect(helpVideoSlots.map((slot) => helpSlotFile(slot))).toEqual(['', '', ''])
    expect(helpSlotFile({ file: '   ' })).toBe('')
  })
})
