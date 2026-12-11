export const mondayReviewScreens = ['city', 'seo', 'redirect', 'statistics'] as const

export function editorGuideFrameColumns() {
  return 'grid grid-cols-1 gap-4 md:grid-cols-2'
}

export function editorGuideFrames() {
  return {
    screens: [...mondayReviewScreens],
    columns: editorGuideFrameColumns(),
  }
}
