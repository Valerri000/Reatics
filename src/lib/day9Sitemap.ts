import { phaseBSitemapPath } from '@/lib/phaseB'
import { publicSitemapPaths, sitemapPath, type SitemapRecord } from '@/lib/sitemapRecord'
import { sitemapDocument } from '@/lib/sitemapXml'

export const day9SitemapPath = phaseBSitemapPath

export function day9SitemapRow(record: SitemapRecord) {
  return sitemapPath(record)
}

export function day9SitemapXml(paths: string[]) {
  return sitemapDocument(publicSitemapPaths(paths))
}
