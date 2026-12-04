import { alertMonths, alertSchedule } from '@/lib/alertSchedule'
import { createFolder } from '@/lib/favoriteFolders'
import { seekerCanSave } from '@/lib/reviewSaves'
import { prepareRecipients } from '@/lib/searchRecipients'

export function phaseDSavesMilestone() {
  const folder = createFolder([], 'Glendale', '2026-12-04T15:00:00.000Z')
  const five = prepareRecipients('a@example.com b@example.com c@example.com d@example.com e@example.com')
  const six = prepareRecipients('a@example.com b@example.com c@example.com d@example.com e@example.com f@example.com')
  return {
    folder: folder.some((item) => item.name === 'Glendale'),
    signedIn: seekerCanSave({ id: 1 }),
    signedOut: seekerCanSave(null),
    five: five.ok === true && five.addresses.length === 5,
    overLimit: six.ok === false,
    months: [...alertMonths],
    weekly: alertSchedule('weekly', 3)?.months === 3,
  }
}
