import { phaseEDay1Check } from '@/lib/phaseEDay1'

export function phaseEDay1Close() {
  const check = phaseEDay1Check()
  return {
    ready: check.reviewAccepted && check.passwordKept && check.corrections === 0,
    held: check.exportPresent === false && check.loaded === 0 && check.searchRows === 0 && check.searchable === false && check.log === 0,
    walked: check.city === '/glendale' && check.listing === '/listings/201-n-brand' && check.map === '/map?city=Glendale' && check.stops === 0,
  }
}
