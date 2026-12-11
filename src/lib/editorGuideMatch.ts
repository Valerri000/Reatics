import { seoFieldList } from '@/fields/seo'

import { editorSeoLabels } from '@/lib/editorGuideSeo'

export function cityScreenLabels() {
  const seo = seoFieldList.map((field) => {
    if (!('label' in field) || typeof field.label !== 'string') return ''
    return field.label
  })
  return ['Title', 'Slug', 'Status', ...seo]
}

export function editorGuideMismatches(labels: readonly string[]) {
  const screen = new Set(cityScreenLabels())
  return labels.filter((label) => !screen.has(label))
}

export function seoBlockMatchesScreen() {
  return editorGuideMismatches(editorSeoLabels()).length === 0
}
