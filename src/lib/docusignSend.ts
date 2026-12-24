import { createSign } from 'node:crypto'

import {
  docusignLocalEnvelope,
  docusignSandboxBase,
  docusignSandboxReady,
  docusignTestOnly,
  envelopeCompleted,
  localTestEnvelopeId,
  signedCopyFailed,
  signedCopyWaiting,
  testLeasePdf,
  type SandboxSigner,
} from '@/lib/docusignSandbox'

function rsaKey(value: string) {
  return value.replace(/\\n/g, '\n')
}

function jwtAssertion(input: { integrationKey: string; userId: string; rsa: string }) {
  const header = Buffer.from(JSON.stringify({ alg: 'RS256', typ: 'JWT' })).toString('base64url')
  const now = Math.floor(Date.now() / 1000)
  const body = Buffer.from(
    JSON.stringify({
      iss: input.integrationKey,
      sub: input.userId,
      aud: 'account-d.docusign.com',
      iat: now,
      exp: now + 3600,
      scope: 'signature impersonation',
    }),
  ).toString('base64url')
  const signer = createSign('RSA-SHA256')
  signer.update(`${header}.${body}`)
  return `${header}.${body}.${signer.sign(rsaKey(input.rsa), 'base64url')}`
}

function sandboxEnv() {
  return {
    DOCUSIGN_ENV: process.env.DOCUSIGN_ENV,
    DOCUSIGN_BASE_PATH: process.env.DOCUSIGN_BASE_PATH,
    DOCUSIGN_INTEGRATION_KEY: process.env.DOCUSIGN_INTEGRATION_KEY,
    DOCUSIGN_USER_ID: process.env.DOCUSIGN_USER_ID,
    DOCUSIGN_ACCOUNT_ID: process.env.DOCUSIGN_ACCOUNT_ID,
    DOCUSIGN_RSA_KEY: process.env.DOCUSIGN_RSA_KEY,
  }
}

async function sandboxSession() {
  const env = sandboxEnv()
  if (!docusignSandboxReady(env)) return null
  const base = docusignSandboxBase(env.DOCUSIGN_BASE_PATH)
  const tokenResponse = await fetch('https://account-d.docusign.com/oauth/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: jwtAssertion({
        integrationKey: env.DOCUSIGN_INTEGRATION_KEY!.trim(),
        userId: env.DOCUSIGN_USER_ID!.trim(),
        rsa: env.DOCUSIGN_RSA_KEY!.trim(),
      }),
    }),
  })
  const tokenBody = (await tokenResponse.json()) as { access_token?: string }
  if (!tokenResponse.ok || !tokenBody.access_token) return null
  return {
    base,
    token: tokenBody.access_token,
    accountId: env.DOCUSIGN_ACCOUNT_ID!.trim(),
  }
}

export async function sendSandboxEnvelope(
  dealId: number,
  signers: { tenant: SandboxSigner; owner: SandboxSigner },
) {
  const localId = localTestEnvelopeId(dealId)
  try {
    const session = await sandboxSession()
    if (!session) return { envelopeId: localId, message: docusignLocalEnvelope }
    const envelopeResponse = await fetch(`${session.base}/v2.1/accounts/${session.accountId}/envelopes`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${session.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        emailSubject: 'Reatics sandbox test lease',
        status: 'sent',
        documents: [
          {
            documentBase64: Buffer.from(testLeasePdf()).toString('base64'),
            name: 'sandbox-test-lease.pdf',
            fileExtension: 'pdf',
            documentId: '1',
          },
        ],
        recipients: {
          signers: [
            {
              email: signers.tenant.email,
              name: signers.tenant.name,
              recipientId: '1',
              routingOrder: '1',
              tabs: {
                signHereTabs: [{ documentId: '1', pageNumber: '1', xPosition: '36', yPosition: '90' }],
              },
            },
            {
              email: signers.owner.email,
              name: signers.owner.name,
              recipientId: '2',
              routingOrder: '2',
              tabs: {
                signHereTabs: [{ documentId: '1', pageNumber: '1', xPosition: '160', yPosition: '90' }],
              },
            },
          ],
        },
      }),
    })
    const envelopeBody = (await envelopeResponse.json()) as { envelopeId?: string }
    if (!envelopeResponse.ok || !envelopeBody.envelopeId) {
      return { envelopeId: localId, message: docusignLocalEnvelope }
    }
    return {
      envelopeId: envelopeBody.envelopeId,
      message: `${docusignTestOnly} Sent to ${signers.tenant.email} and ${signers.owner.email}.`,
    }
  } catch {
    return { envelopeId: localId, message: docusignLocalEnvelope }
  }
}

export async function readSandboxEnvelope(envelopeId: string) {
  try {
    const session = await sandboxSession()
    if (!session) return { completed: false, message: signedCopyFailed }
    const response = await fetch(
      `${session.base}/v2.1/accounts/${session.accountId}/envelopes/${envelopeId}`,
      { headers: { Authorization: `Bearer ${session.token}` } },
    )
    const body = (await response.json()) as { status?: string }
    if (!response.ok) return { completed: false, message: signedCopyFailed }
    if (!envelopeCompleted(body.status)) return { completed: false, message: signedCopyWaiting }
    return { completed: true, message: '' }
  } catch {
    return { completed: false, message: signedCopyFailed }
  }
}

export async function downloadSignedPdf(envelopeId: string) {
  try {
    const session = await sandboxSession()
    if (!session) return null
    const response = await fetch(
      `${session.base}/v2.1/accounts/${session.accountId}/envelopes/${envelopeId}/documents/combined`,
      { headers: { Authorization: `Bearer ${session.token}` } },
    )
    if (!response.ok) return null
    return Buffer.from(await response.arrayBuffer())
  } catch {
    return null
  }
}
