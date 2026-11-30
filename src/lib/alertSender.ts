export function mailboxConnected(env: { RESEND_API_KEY?: string; POSTMARK_SERVER_TOKEN?: string }) {
  const resend = env.RESEND_API_KEY?.trim() || ''
  const postmark = env.POSTMARK_SERVER_TOKEN?.trim() || ''
  return Boolean(resend || postmark)
}

export function alertSenderRuns(connected: boolean) {
  return connected
}
