export const reviewSaveKinds = ['folder', 'search', 'alert'] as const

export function seekerCanSave(user: { id?: number | string | null } | null) {
  return Boolean(user?.id)
}
