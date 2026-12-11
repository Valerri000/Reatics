export const cityCollectionPath = '/admin/collections/cities'

export function cityDocumentPath(id: number | string) {
  return `${cityCollectionPath}/${id}`
}

export const cityPublishSteps = [
  'Sign in to the admin.',
  'Open Cities.',
  'Create a city or open an existing city.',
  'Enter the title.',
  'Enter the slug. The public address is a slash followed by the slug.',
  'Write the body.',
  'Fill the SEO block.',
  'Set Status to Published.',
  'Save.',
] as const
