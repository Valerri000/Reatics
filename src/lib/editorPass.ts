import { canEditPages, type RoleUser } from '@/lib/roles'
import { redirectForSlugChange } from '@/lib/slugRedirect'

export function editorPublishes(user: RoleUser) {
  return canEditPages(user)
}

export function editorUrlRedirect(previousSlug: string, nextSlug: string) {
  return redirectForSlugChange('pages', previousSlug, nextSlug)
}
