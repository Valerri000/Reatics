export function titleChange(current: { title: string; slug: string }, title: string) {
  return {
    title: title.trim(),
    slug: current.slug,
  }
}

export const titleChangeSteps = [
  'Open the city.',
  'Change the title.',
  'Save.',
  'The slug stays the same, so the public address does not change.',
] as const
