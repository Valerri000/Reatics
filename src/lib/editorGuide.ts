import { cityPublishSteps } from '@/lib/editorGuideCity'
import { cityPublishMessage } from '@/lib/editorGuidePublish'
import { editorSeoLabels } from '@/lib/editorGuideSeo'
import { citySlugSteps } from '@/lib/editorGuideSlug'
import { titleChangeSteps } from '@/lib/editorGuideTitle'

export function editorGuide() {
  return {
    audience: 'A content manager or an owner can publish a city page. A moderator cannot.',
    hire: 'A new hire can publish a city page and change a title without a developer.',
    publish: [...cityPublishSteps],
    publishMessage: cityPublishMessage,
    title: [...titleChangeSteps],
    seo: editorSeoLabels(),
    slug: [...citySlugSteps],
    redirect: 'A slug change stores the previous address as a 301 to the new address.',
    shots: 'Screenshots come from staging.',
  }
}

export function editorGuideText() {
  const guide = editorGuide()
  return [
    guide.audience,
    guide.hire,
    ...guide.publish,
    guide.publishMessage,
    ...guide.title,
    guide.seo.join(', '),
    ...guide.slug,
    guide.redirect,
    guide.shots,
  ].join('\n')
}

export function editorGuideOmitsLegal(text: string) {
  return !text.includes('Terms') && !text.includes('Privacy')
}
