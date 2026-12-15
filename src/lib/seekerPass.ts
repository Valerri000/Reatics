import { alertSchedule } from '@/lib/alertSchedule'
import { alertSenderRuns, mailboxConnected } from '@/lib/alertSender'
import { chooseKind, filtersFromQuery, type MapFilters } from '@/lib/mapFilters'
import { favoriteNeedsSignIn } from '@/lib/mapHover'

export function seekerSearch(query: { place?: string; kind?: string; type?: string }) {
  return filtersFromQuery(query)
}

export function seekerFilter(filters: MapFilters, kind: MapFilters['kind']) {
  return chooseKind(filters, kind)
}

export function seekerSaves(user: { id: number } | null) {
  return !favoriteNeedsSignIn(user)
}

export function seekerAlert(cadence: string, months: number) {
  const schedule = alertSchedule(cadence, months)
  const connected = mailboxConnected({})
  return {
    saved: schedule !== null,
    cadence: schedule?.cadence ?? '',
    months: schedule?.months ?? 0,
    senderRuns: alertSenderRuns(connected),
  }
}
