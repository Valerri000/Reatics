import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { auditEntryFields } from '@/lib/securityAuditEntry'

describe('phase E day 6 entry note', () => {
  it('records the fields on an audit row', () => {
    const note = readFileSync('docs/phase-e-day-6-entry.md', 'utf8')
    expect(note).toContain('time, the actor, the action, and the target')
    expect(auditEntryFields.join(', ')).toBe('time, actor, action, target')
  })
})
