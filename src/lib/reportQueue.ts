import { canWorkQueues } from '@/lib/listingQueue'
import type { RoleUser } from '@/lib/roles'

export type StoredReport = {
  id: number
  name: string
  email: string
  errorType: string
  description: string
}

export function canReadReportQueue(user: RoleUser) {
  return canWorkQueues(user)
}

export function reportQueue(reports: StoredReport[]) {
  return reports.map((report) => ({
    id: report.id,
    name: report.name.trim(),
    email: report.email.trim(),
    errorType: report.errorType,
    description: report.description.trim(),
  }))
}
