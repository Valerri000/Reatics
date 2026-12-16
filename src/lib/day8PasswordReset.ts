import { mailboxConnected } from '@/lib/alertSender'
import { passwordCodeMessage } from '@/lib/passwordResetMail'

export const day8ReviewInbox = 'valeeri@myperfectworkplace.com'

export function day8PasswordReset(env: { RESEND_API_KEY?: string }) {
  const connected = mailboxConnected(env)
  const message = passwordCodeMessage(day8ReviewInbox, 'review')
  return {
    connected,
    from: message.from,
    to: message.to[0],
    sent: connected,
    stored: !connected,
  }
}
