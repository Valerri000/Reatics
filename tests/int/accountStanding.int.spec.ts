import { describe, expect, it } from 'vitest'

import { nextStanding, standingBlocksEntry } from '@/lib/accountStanding'

describe('account standing', () => {
  it('blocks or suspends a user and restores an active user', () => {
    expect(nextStanding('block')).toBe('blocked')
    expect(nextStanding('suspend')).toBe('suspended')
    expect(nextStanding('restore')).toBe('active')
    expect(standingBlocksEntry('blocked')).toBe(true)
    expect(standingBlocksEntry('suspended')).toBe(true)
    expect(standingBlocksEntry('active')).toBe(false)
  })
})
