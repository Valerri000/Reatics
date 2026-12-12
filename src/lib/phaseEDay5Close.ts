import { phaseEDay5Check } from '@/lib/phaseEDay5'

export function phaseEDay5Close() {
  const check = phaseEDay5Check()
  return {
    guide:
      check.owner === true &&
      check.manager === true &&
      check.moderator === false &&
      check.publishSteps === 9 &&
      check.blocked === true &&
      check.titleKeepsSlug === true &&
      check.status === 301 &&
      check.fromPath === '/glendale' &&
      check.toPath === '/glendale-ca' &&
      check.legal === true,
    shots: check.shots === 'staging',
    midday: check.draft === true && check.redirect === true && check.statistics === true,
    match: check.matches === true,
    frame: check.phone === true && check.desktop === true && check.monday === 'city,seo,redirect,statistics',
  }
}
