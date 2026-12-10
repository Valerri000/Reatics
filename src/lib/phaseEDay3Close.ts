import { phaseEDay3Check } from '@/lib/phaseEDay3'

export function phaseEDay3Close() {
  const check = phaseEDay3Check()
  return {
    mapped: check.status === 301 && check.sameSlug && check.oneToOne && check.editable === 'fromPath,toPath,statusCode',
    counted: check.produced === 0 && check.oldUrls === 0 && check.missing === 0 && check.extra === 0,
    held: check.switched === false && check.drupalUp && check.dnsChanged === false,
    frame: check.empty === 0 && check.one === 1 && check.listing && check.phone && check.desktop,
  }
}
