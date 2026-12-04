export function searchMessageRecord(input: { name: string; address: string; path: string; connected: boolean }) {
  return {
    name: input.name,
    toAddress: input.address,
    body: input.path,
    status: 'stored' as const,
    sent: false,
    waiting: input.connected ? false : true,
  }
}

export function searchShareLink(path: string, origin: string) {
  const base = origin.replace(/\/$/, '')
  return `${base}${path.startsWith('/') ? path : `/${path}`}`
}

export function searchShareMessage(input: { name: string; address: string; link: string; replyTo: string }) {
  const name = input.name.trim()
  return {
    from: 'Reatics <info@reatics.com>',
    to: [input.address],
    reply_to: input.replyTo,
    subject: `A Reatics search: ${name}`,
    text: `${name}\n\nOpen this search:\n${input.link}`,
  }
}

export async function deliverSearchShare(
  input: { name: string; address: string; link: string; replyTo: string },
  env: { RESEND_API_KEY?: string },
) {
  const key = env.RESEND_API_KEY?.trim()
  if (!key) return false
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(searchShareMessage(input)),
    })
    return response.ok
  } catch {
    return false
  }
}
