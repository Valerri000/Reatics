export const day8Page = {
  slug: 'glendale',
  title: 'Glendale',
}

export function pageComesBack(restored: { slug: string }) {
  return restored.slug === day8Page.slug
}
