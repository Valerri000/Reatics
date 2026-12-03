import { describe, expect, it } from 'vitest'

import { reviewSaveKinds, seekerCanSave } from '@/lib/reviewSaves'

describe('review saves', () => {
  it('lets a signed-in seeker save a folder, a search, and an alert', () => {
    expect(seekerCanSave({ id: 4 })).toBe(true)
    expect(seekerCanSave(null)).toBe(false)
    expect([...reviewSaveKinds]).toEqual(['folder', 'search', 'alert'])
  })
})
