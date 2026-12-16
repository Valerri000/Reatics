import { backupAccount, backupRetentionDays, backupSchedule } from '@/lib/backups'
import { domainHold } from '@/lib/domainHold'

export function day8BackupHold() {
  const hold = domainHold()
  return {
    schedule: backupSchedule,
    retentionDays: backupRetentionDays,
    account: backupAccount,
    productionChanged: false,
    dnsChanged: hold.dnsChanged,
    switched: hold.switched,
  }
}
