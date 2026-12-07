import { describe, expect, it } from 'vitest'

import { phaseEHostCheck } from '@/lib/phaseEHost'

describe('phase E host', () => {
  it('keeps the review host and the four test accounts', () => {
    const host = phaseEHostCheck()
    expect(host.home).toBe('https://18.118.84.127')
    expect(host.admin).toBe('https://18.118.84.127/admin')
    expect(host.homePath).toBe('/')
    expect(host.adminPath).toBe('/admin')
    expect(host.passwordKept).toBe(true)
    expect(host.accounts).toEqual([
      'staging-owner@example.com',
      'staging-content@example.com',
      'staging-moderator@example.com',
      'staging-member@example.com',
    ])
  })
})
