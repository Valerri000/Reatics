import { phaseEDay9Check } from '@/lib/phaseEDay9'

export function phaseEDay9Close() {
  const check = phaseEDay9Check()
  return {
    repository: check.repository,
    hosting: check.hosting,
    dns: check.dns,
    stripe: check.stripe,
    mapbox: check.mapbox,
    email: check.email,
    analytics: check.analytics,
    index: check.index,
    sitemap: check.sitemap,
    searchConsole: check.searchConsole,
    changeOfAddress: check.changeOfAddress,
    redirect: check.redirect,
    legal: check.legal,
    rollback: check.rollback,
    drupal: check.drupal,
    corrections: check.corrections,
    review: check.review,
    walkthrough: check.walkthrough,
    open: check.open,
    waiting: check.waiting,
  }
}
