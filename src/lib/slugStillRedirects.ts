import { redirectForSlugChange } from '@/lib/slugRedirect'

export function slugStillRedirects(previousSlug: string, nextSlug: string) {
  return redirectForSlugChange('listings', previousSlug, nextSlug)
}
