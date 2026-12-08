import { mailboxConnected } from '@/lib/alertSender'

export function migratedPasswordReset(email: string) {
  const connected = mailboxConnected({})
  return {
    to: email.trim().toLowerCase(),
    sent: connected,
    waiting: !connected,
  }
}
