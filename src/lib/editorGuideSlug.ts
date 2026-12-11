import { publicPath } from '@/lib/paths'
import { redirectForSlugChange } from '@/lib/slugRedirect'

export function cityPublicPath(slug: string) {
  return publicPath('cities', slug)
}

export function citySlugChange(previousSlug: string, nextSlug: string) {
  return redirectForSlugChange('cities', previousSlug, nextSlug)
}

export const citySlugSteps = [
  'Open the city.',
  'Change the slug.',
  'Save.',
  'The previous address is stored as a 301 to the new address.',
] as const
