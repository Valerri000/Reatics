export const day7Screens = ['homepage', 'search', 'listing', 'city'] as const

export function day7FrameColumns() {
  return 'grid grid-cols-1 gap-4 md:grid-cols-2'
}

export function day7Frames() {
  return {
    screens: [...day7Screens],
    columns: day7FrameColumns(),
  }
}
