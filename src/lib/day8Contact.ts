import { mailboxConnected } from '@/lib/alertSender'
import { contactMailMessage } from '@/lib/contactMail'
import { day8ReviewInbox } from '@/lib/day8PasswordReset'

export function day8Contact(env: { RESEND_API_KEY?: string }) {
  const connected = mailboxConnected(env)
  const message = contactMailMessage(
    {
      name: 'Staging review',
      email: day8ReviewInbox,
      message: 'Stored contact from the backup test.',
    },
    day8ReviewInbox,
  )
  return {
    connected,
    from: message.from,
    to: message.to[0],
    sent: connected,
    stored: !connected,
  }
}
