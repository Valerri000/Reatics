import { day8Page } from '@/lib/day8PageRestore'

export function pageMatchesBackup(
  saved: { slug: string; title: string },
  restored: { slug: string; title: string },
) {
  return saved.slug === restored.slug && saved.title === restored.title
}

export function day8PageMatch() {
  return pageMatchesBackup(day8Page, { slug: day8Page.slug, title: day8Page.title })
}
