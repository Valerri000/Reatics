import { describe, expect, it } from 'vitest'

import { dashboardCopy } from '@/lib/dashboardCopy'

describe('dashboard copy', () => {
  it('names the empty profile, listings, inquiries, photo, directory, and help slot', () => {
    expect(dashboardCopy.emptyProfile).toBe('No profile details yet.')
    expect(dashboardCopy.emptyListings).toBe('No listings yet.')
    expect(dashboardCopy.emptyInquiries).toBe('No inquiries yet.')
    expect(dashboardCopy.emptyPhoto).toBe('No photo yet.')
    expect(dashboardCopy.emptyDirectory).toBe('No brokers are listed yet.')
    expect(dashboardCopy.emptyHelp).toBe('This video slot is empty.')
    expect(dashboardCopy.signIn).toBe('Sign in to open your dashboard.')
  })
})
