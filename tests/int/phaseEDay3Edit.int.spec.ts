import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { migrationRedirect } from '@/lib/migrationRedirect'
import { redirectEditableFields } from '@/lib/redirectEditable'
import { redirectIsOneToOne } from '@/lib/redirectPair'

describe('phase E day 3 edit', () => {
  it('records an editable one-to-one redirect', () => {
    const note = readFileSync('docs/phase-e-day-3-edit.md', 'utf8')
    const row = migrationRedirect('/offices/glendale', '/glendale')
    expect(note).toContain('one old path to one Reatics path')
    expect(note).toContain('status 301')
    expect(note).toContain('from path, the to path, and the status code')
    expect(row && redirectIsOneToOne([row])).toBe(true)
    expect(redirectEditableFields()).toEqual(['fromPath', 'toPath', 'statusCode'])
  })
})
