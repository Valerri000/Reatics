import type { RoleUser } from '@/lib/roles'
import { canModerate } from '@/lib/roles'

export const queueActions = ['approve', 'edit', 'delete'] as const

export type QueueAction = (typeof queueActions)[number]

export function canWorkQueues(user: RoleUser) {
  return canModerate(user)
}

export function applyQueueAction(
  action: QueueAction,
  listing: { id: number; slug: string; approved?: boolean | null },
) {
  if (action === 'delete') return { id: listing.id, slug: listing.slug, deleted: true, edited: false, approved: false }
  if (action === 'approve') {
    return { id: listing.id, slug: listing.slug, deleted: false, edited: false, approved: true, robots: 'index' as const, sitemap: true }
  }
  return { id: listing.id, slug: listing.slug, deleted: false, edited: true, approved: listing.approved === true }
}
