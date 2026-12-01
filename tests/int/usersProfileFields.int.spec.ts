import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('users broker profile fields', () => {
  it('stores a photo, bio, markets, and property types on the account', () => {
    const source = readFileSync('src/collections/Users.ts', 'utf8')
    expect(source).toContain("name: 'photo'")
    expect(source).toContain("relationTo: 'media'")
    expect(source).toContain("name: 'bio'")
    expect(source).toContain("name: 'markets'")
    expect(source).toContain("name: 'propertyTypes'")
  })
})
