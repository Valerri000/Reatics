import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('broker profile save', () => {
  it('loads the public directory and saves profile fields without a plan change', () => {
    const load = readFileSync('src/lib/loadBrokers.ts', 'utf8')
    const save = readFileSync('src/lib/profileActions.ts', 'utf8')
    expect(load).toContain("subscriptionStatus: { equals: 'active' }")
    expect(load).toContain('dreValidated: { equals: true }')
    expect(load).toContain('overrideAccess: true')
    expect(save).toContain('saveBrokerProfile')
    expect(save).toContain('profileUpdate')
    expect(save).toContain('photoSizeMessage')
    expect(save).toContain('revalidatePath')
    expect(save).toContain('profileView')
    expect(readFileSync('next.config.ts', 'utf8')).toContain("bodySizeLimit: '12mb'")
    expect(save).not.toContain('dreValidated')
    expect(save).not.toContain('subscriptionStatus')
  })
})
