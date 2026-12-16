import { describe, expect, it } from 'vitest'

import { day8Page } from '@/lib/day8PageRestore'
import { day8PageMatch, pageMatchesBackup } from '@/lib/day8PageMatch'

describe('day 8 page match', () => {
  it('matches the restored page to the backup', () => {
    expect(day8PageMatch()).toBe(true)
    expect(pageMatchesBackup(day8Page, { slug: day8Page.slug, title: 'Other' })).toBe(false)
  })
})
