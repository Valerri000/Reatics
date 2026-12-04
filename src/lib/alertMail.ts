import type { AlertCadence } from '@/lib/alertSchedule'

const waitDays: Record<AlertCadence, number> = {
  daily: 1,
  weekly: 7,
  monthly: 30,
}

const cadenceLabel: Record<AlertCadence, string> = {
  daily: 'Daily',
  weekly: 'Weekly',
  monthly: 'Monthly',
}

export function alertIsDue(input: {
  lastSentAt?: string | null
  cadence: AlertCadence
  endsOn: string
  now: string
}) {
  const now = new Date(input.now)
  const ends = new Date(input.endsOn)
  if (Number.isNaN(now.getTime()) || Number.isNaN(ends.getTime()) || now.getTime() > ends.getTime()) return false
  if (!input.lastSentAt) return true
  const last = new Date(input.lastSentAt)
  if (Number.isNaN(last.getTime())) return true
  const days = (now.getTime() - last.getTime()) / 86400000
  return days >= waitDays[input.cadence]
}

export function alertNoticeMessage(input: {
  name: string
  email: string
  cadence: AlertCadence
  endsOn: string
  link: string
  listings: { title: string; city: string }[]
}) {
  const matches = input.listings.length
    ? input.listings.map((listing) => (listing.city ? `${listing.title} - ${listing.city}` : listing.title))
    : ['No listings match this search.']
  return {
    from: 'Reatics <info@reatics.com>',
    to: [input.email],
    subject: `Reatics alert: ${input.name}`,
    text: `${input.name}\n${cadenceLabel[input.cadence]}. Ends ${input.endsOn.slice(0, 10)}.\n\nOpen this search:\n${input.link}\n\n${matches.join('\n')}`,
  }
}

export async function deliverAlertNotice(
  input: Parameters<typeof alertNoticeMessage>[0],
  env: { RESEND_API_KEY?: string },
) {
  const key = env.RESEND_API_KEY?.trim()
  if (!key) return { ok: false, id: '' }
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(alertNoticeMessage(input)),
    })
    const body = (await response.json().catch(() => ({}))) as { id?: unknown }
    return { ok: response.ok, id: typeof body.id === 'string' ? body.id : '' }
  } catch {
    return { ok: false, id: '' }
  }
}
