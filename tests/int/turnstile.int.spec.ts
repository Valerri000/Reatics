import { describe, expect, it } from 'vitest'

import { signTurnstilePass, turnstilePassValid } from '@/lib/turnstilePass'
import { turnstileSecret, turnstileSiteKey, turnstileSucceeded, turnstileTestSecret, turnstileTestSiteKey } from '@/lib/turnstile'

describe('turnstile', () => {
  it('uses a configured key and accepts only a signed pass', () => {
    expect(turnstileSiteKey({})).toBe(turnstileTestSiteKey)
    expect(turnstileSecret({})).toBe(turnstileTestSecret)
    expect(turnstileSiteKey({ TURNSTILE_SITE_KEY: ' site-key ' })).toBe('site-key')
    expect(turnstileSucceeded({ success: true })).toBe(true)
    expect(turnstileSucceeded({ success: false })).toBe(false)
    const now = Date.parse('2026-12-09T16:00:00-08:00')
    const pass = signTurnstilePass('secret', now)
    expect(turnstilePassValid(pass, 'secret', now + 1000)).toBe(true)
    expect(turnstilePassValid(pass, 'other', now + 1000)).toBe(false)
    expect(turnstilePassValid(pass, 'secret', now + 9 * 60 * 60 * 1000)).toBe(false)
    expect(turnstilePassValid(undefined, 'secret', now)).toBe(false)
  })
})
