import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { slugStillRedirects } from '@/lib/slugStillRedirects'

describe('phase E day 3 slug', () => {
  it('records the existing slug redirect', () => {
    const note = readFileSync('docs/phase-e-day-3-slug.md', 'utf8')
    expect(note).toContain('keeps the previous URL as a 301')
    expect(note).toContain('already in place from Phase B')
    expect(note).toContain('The same slug does not add a redirect.')
    expect(slugStillRedirects('201-n-brand', '201-n-brand-blvd')?.statusCode).toBe(301)
    expect(slugStillRedirects('201-n-brand', '201-n-brand')).toBeNull()
  })
})
