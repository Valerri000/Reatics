import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { phaseDDay7Check } from '@/lib/phaseDDay7'

describe('phase D day 7', () => {
  it('matches the day 7 note to the dashboard and directory rules', () => {
    const check = phaseDDay7Check()
    expect(check.seeker).toEqual(['Profile', 'Favorites', 'Searches', 'Alerts', 'Saved brokers'])
    expect(check.broker).toEqual(['Profile', 'Listings', 'Inquiries'])
    expect(check.seekerAddsListing).toBe(false)
    expect(check.brokerAddsListing).toBe(false)
    expect(check.seekerListed).toBe(false)
    expect(check.coworkingListed).toBe(false)
    expect(check.compedListed).toBe(false)
    expect(check.activeListed).toBe(true)
    expect(check.planCents).toBe(12900)
    expect(check.helpFiles).toEqual(['', '', ''])
    expect(check.profileFields).toContain('photo')
    expect(check.profileFields).toContain('dreNumber')
    const note = readFileSync('docs/phase-d-day-7.md', 'utf8')
    expect(note).toContain('no add-listing control')
    expect(note).toContain('active $129 plan')
    expect(note).toContain('slots stay empty')
  })
})
