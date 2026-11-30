import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { alertSenderRuns, mailboxConnected } from '@/lib/alertSender'

describe('alert sender', () => {
  it('stays off until the mailbox is connected', () => {
    expect(mailboxConnected({})).toBe(false)
    expect(alertSenderRuns(false)).toBe(false)
    expect(mailboxConnected({ RESEND_API_KEY: 're_test' })).toBe(true)
    expect(mailboxConnected({ POSTMARK_SERVER_TOKEN: 'pm_test' })).toBe(true)
    const action = readFileSync('src/lib/searchActions.ts', 'utf8')
    expect(action).not.toContain('setInterval')
    expect(action).not.toContain('api.resend.com')
    expect(action).not.toContain('api.postmarkapp.com')
  })
})
