export const editorSeoFields = [
  { name: 'pageTitle', label: 'Page title' },
  { name: 'metaDescription', label: 'Meta description' },
  { name: 'robots', label: 'Index' },
  { name: 'canonicalUrl', label: 'Canonical URL' },
  { name: 'h1', label: 'H1' },
  { name: 'imageAlt', label: 'Image alt' },
  { name: 'socialTitle', label: 'Social title' },
  { name: 'socialDescription', label: 'Social description' },
  { name: 'sitemap', label: 'Include in sitemap' },
] as const

export function editorSeoLabels() {
  return editorSeoFields.map((field) => field.label)
}
