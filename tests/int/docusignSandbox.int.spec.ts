import { describe, expect, it } from 'vitest'

import {
  docusignSandboxBase,
  docusignSandboxReady,
  envelopeCompleted,
  localEnvelope,
  localTestEnvelopeId,
  sandboxSigners,
} from '@/lib/docusignSandbox'

describe('docusign sandbox', () => {
  it('accepts only the demo host and records a local test envelope without keys', () => {
    expect(docusignSandboxBase('https://demo.docusign.net/restapi')).toContain('demo.docusign.net')
    expect(docusignSandboxBase('https://www.docusign.net/restapi')).toBe('')
    expect(
      docusignSandboxReady({
        DOCUSIGN_ENV: 'sandbox',
        DOCUSIGN_BASE_PATH: 'https://demo.docusign.net/restapi',
      }),
    ).toBe(false)
    expect(
      docusignSandboxReady({
        DOCUSIGN_ENV: 'production',
        DOCUSIGN_BASE_PATH: 'https://demo.docusign.net/restapi',
        DOCUSIGN_INTEGRATION_KEY: 'key',
        DOCUSIGN_USER_ID: 'user',
        DOCUSIGN_ACCOUNT_ID: 'account',
        DOCUSIGN_RSA_KEY: 'rsa',
      }),
    ).toBe(false)
    expect(localTestEnvelopeId(12)).toBe('sandbox-test-12')
    expect(localEnvelope('sandbox-test-12')).toBe(true)
    expect(localEnvelope('27ce2cd4-7d89-86bf-81ae-6c259ecc18fa')).toBe(false)
    expect(envelopeCompleted('completed')).toBe(true)
    expect(envelopeCompleted('sent')).toBe(false)
    expect(
      sandboxSigners({
        tenantEmail: 'tenant@example.com',
        tenantName: 'Tenant',
        ownerEmail: 'owner@example.com',
        ownerName: 'Owner',
      }),
    ).toEqual({
      tenant: { email: 'tenant@example.com', name: 'Tenant' },
      owner: { email: 'owner@example.com', name: 'Owner' },
    })
    expect(
      sandboxSigners({
        tenantEmail: 'same@example.com',
        ownerEmail: 'same@example.com',
      }),
    ).toBe(null)
  })
})
