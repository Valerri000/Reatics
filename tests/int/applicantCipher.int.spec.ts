import { describe, expect, it } from 'vitest'

import { openApplicant, sealApplicant } from '@/lib/applicantCipher'

describe('applicant cipher', () => {
  it('seals and opens the applicant packet', () => {
    const sealed = sealApplicant('{"businessName":"Test Co"}', 'test-secret-value')
    expect(sealed).not.toContain('Test Co')
    expect(openApplicant(sealed, 'test-secret-value')).toBe('{"businessName":"Test Co"}')
    expect(openApplicant(sealed, 'other-secret')).toBe('')
  })
})
