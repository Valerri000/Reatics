import { alertSchedule } from '@/lib/alertSchedule'
import { alertSenderRuns, mailboxConnected } from '@/lib/alertSender'
import { searchMessageRecord } from '@/lib/searchMail'
import { sharedSearchName } from '@/lib/searchName'
import { prepareRecipients } from '@/lib/searchRecipients'

export function phaseDDay6Check() {
  const name = sharedSearchName('  Glendale office ')
  const people = prepareRecipients('a@example.com, b@example.com, c@example.com, d@example.com, e@example.com, f@example.com')
  const five = prepareRecipients('a@example.com b@example.com c@example.com d@example.com e@example.com')
  const schedule = alertSchedule('weekly', 3)
  const connected = mailboxConnected({})
  const message = searchMessageRecord({
    name,
    address: 'a@example.com',
    path: '/map?city=Glendale',
    connected,
  })
  return {
    name,
    alertName: name,
    sendName: name,
    limited: people.ok === false,
    five: five.ok ? five.addresses.length : 0,
    cadence: schedule?.cadence || '',
    months: schedule?.months || 0,
    senderRuns: alertSenderRuns(connected),
    stored: message.status,
    sent: message.sent,
  }
}
