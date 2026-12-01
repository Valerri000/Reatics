import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('broker profile migration', () => {
  it('adds the photo, bio, markets, and property type columns', () => {
    const source = readFileSync('src/migrations/20261201_081500_broker_profile.ts', 'utf8')
    const index = readFileSync('src/migrations/index.ts', 'utf8')
    expect(source).toContain('"bio"')
    expect(source).toContain('"markets"')
    expect(source).toContain('"property_types"')
    expect(source).toContain('"photo_id"')
    expect(index).toContain('20261201_081500_broker_profile')
  })
})
