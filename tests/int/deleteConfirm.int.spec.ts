import { describe, expect, it } from 'vitest'

import { confirmedDelete, deleteAlertPrompt, deleteSearchPrompt } from '@/lib/deleteConfirm'

describe('delete confirmation', () => {
  it('asks before a permanent delete', () => {
    expect(deleteSearchPrompt).toBe('Delete this saved search?')
    expect(deleteAlertPrompt).toBe('Delete this alert?')
    expect(confirmedDelete(false)).toBe(false)
    expect(confirmedDelete(true)).toBe(true)
  })
})
