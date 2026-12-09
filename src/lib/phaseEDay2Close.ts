import { phaseEDay2Check } from '@/lib/phaseEDay2'

export function phaseEDay2Close() {
  const check = phaseEDay2Check()
  return {
    mapped: check.street === '201 N Brand Blvd' && check.price === 4500 && check.photos === 1,
    held: check.draft && check.indexed === false && check.listed === false && check.passwordCopied === false && check.resetWaiting,
    written: check.staged === 0 && check.loaded === 0,
    frame: check.matchesPhaseC && check.phone && check.desktop,
  }
}
