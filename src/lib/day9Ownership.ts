import { backupAccount, backupRetentionDays, backupSchedule } from '@/lib/backups'
import { domainHold } from '@/lib/domainHold'

export const day9Repository = {
  url: 'https://github.com/Valerri000/Reatics',
  companyOrganization: false,
}

export const day9ReviewHost = 'https://77.113.55.110'

export function day9Ownership() {
  const hold = domainHold()
  return {
    repository: day9Repository.url,
    companyOrganization: day9Repository.companyOrganization,
    hosting: day9ReviewHost,
    backupAccount,
    backupSchedule,
    backupRetentionDays,
    dnsChanged: hold.dnsChanged,
    switched: hold.switched,
    host: hold.host,
  }
}
