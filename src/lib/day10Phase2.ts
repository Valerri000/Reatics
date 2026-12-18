import { domainHold } from '@/lib/domainHold'

export function day10Phase2() {
  const hold = domainHold()
  return {
    live: hold.switched,
    kickoffApproved: false,
    starts: false,
  }
}
