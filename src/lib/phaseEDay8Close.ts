import { phaseEDay8Check } from '@/lib/phaseEDay8'

export function phaseEDay8Close() {
  const check = phaseEDay8Check()
  return {
    listing: check.listing,
    page: check.page,
    match: check.match,
    production: check.production,
    password: check.password,
    contact: check.contact,
    screen: check.screen,
    open: check.open,
  }
}
