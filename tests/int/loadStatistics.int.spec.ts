import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('load statistics', () => {
  it('reads records and does not change them', () => {
    const source = readFileSync('src/lib/loadStatistics.ts', 'utf8')
    expect(source).toContain('payload.count')
    expect(source).toContain("collection: 'listings'")
    expect(source).not.toContain('payload.create')
    expect(source).not.toContain('payload.update')
    expect(source).not.toContain('payload.delete')
  })
})
