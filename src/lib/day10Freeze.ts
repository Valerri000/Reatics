import { day9ReviewHost } from '@/lib/day9Ownership'
import { domainHold } from '@/lib/domainHold'

export function day10Freeze() {
  const hold = domainHold()
  return {
    frozen: true,
    host: day9ReviewHost,
    pushed: false,
    dnsChanged: hold.dnsChanged,
    switched: hold.switched,
  }
}
