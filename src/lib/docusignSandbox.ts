export const docusignSandboxHost = 'demo.docusign.net'
export const docusignTestOnly = 'DocuSign sandbox uses test data only.'
export const docusignLocalEnvelope =
  'Sandbox test recorded. DocuSign was not contacted because the sandbox keys are not set.'
export const signerEmailsMissing = 'Test signer emails are missing.'
export const signedCopySaved = 'Signed copy saved.'
export const signedCopyWaiting = 'The signed copy is not ready yet. Both test signers still need to sign.'
export const signedCopyFirst = 'Send the sandbox test first.'
export const signedCopyLocal = 'A signed copy cannot be saved from a local test envelope.'
export const signedCopyFailed = 'The signed copy could not be saved.'

export type SandboxSigner = {
  email: string
  name: string
}

export function sandboxSigners(input: {
  tenantEmail?: string | null
  tenantName?: string | null
  ownerEmail?: string | null
  ownerName?: string | null
}) {
  const tenantEmail = input.tenantEmail?.trim().toLowerCase() || ''
  const ownerEmail = input.ownerEmail?.trim().toLowerCase() || ''
  if (!tenantEmail || !ownerEmail || tenantEmail === ownerEmail) return null
  return {
    tenant: { email: tenantEmail, name: input.tenantName?.trim() || 'Sandbox Tenant' },
    owner: { email: ownerEmail, name: input.ownerName?.trim() || 'Sandbox Owner' },
  }
}

export function envelopeCompleted(status?: string | null) {
  return (status || '').trim().toLowerCase() === 'completed'
}

export function localEnvelope(id?: string | null) {
  return Boolean(id?.startsWith('sandbox-test-'))
}

export function docusignSandboxBase(base?: string | null) {
  const value = base?.trim() || `https://${docusignSandboxHost}/restapi`
  try {
    const url = new URL(value)
    return url.hostname === docusignSandboxHost ? url.toString().replace(/\/$/, '') : ''
  } catch {
    return ''
  }
}

export function docusignSandboxReady(env: {
  DOCUSIGN_ENV?: string
  DOCUSIGN_BASE_PATH?: string
  DOCUSIGN_INTEGRATION_KEY?: string
  DOCUSIGN_USER_ID?: string
  DOCUSIGN_ACCOUNT_ID?: string
  DOCUSIGN_RSA_KEY?: string
}) {
  if ((env.DOCUSIGN_ENV || '').trim().toLowerCase() !== 'sandbox') return false
  if (!docusignSandboxBase(env.DOCUSIGN_BASE_PATH)) return false
  return Boolean(
    env.DOCUSIGN_INTEGRATION_KEY?.trim() &&
      env.DOCUSIGN_USER_ID?.trim() &&
      env.DOCUSIGN_ACCOUNT_ID?.trim() &&
      env.DOCUSIGN_RSA_KEY?.trim(),
  )
}

export function localTestEnvelopeId(dealId: number) {
  return `sandbox-test-${dealId}`
}

export function testLeasePdf() {
  return `%PDF-1.1
1 0 obj<< /Type /Catalog /Pages 2 0 R >>endobj
2 0 obj<< /Type /Pages /Kids [3 0 R] /Count 1 >>endobj
3 0 obj<< /Type /Page /Parent 2 0 R /MediaBox [0 0 300 144] /Contents 4 0 R /Resources<< /Font<< /F1 5 0 R >> >> >>endobj
4 0 obj<< /Length 68 >>stream
BT /F1 12 Tf 20 100 Td (Reatics sandbox test lease) Tj ET
endstream
endobj
5 0 obj<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>endobj
xref
0 6
trailer<< /Size 6 /Root 1 0 R >>
startxref
0
%%EOF
`
}
