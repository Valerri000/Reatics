import { canPublishCity } from '@/lib/editorGuideAccess'
import { editorGuide, editorGuideOmitsLegal, editorGuideText } from '@/lib/editorGuide'
import { editorGuideFrames } from '@/lib/editorGuideFrames'
import { seoBlockMatchesScreen } from '@/lib/editorGuideMatch'
import { cityPublishErrors } from '@/lib/editorGuidePublish'
import { editorSeoLabels } from '@/lib/editorGuideSeo'
import { editorGuideShotHost } from '@/lib/editorGuideShots'
import { citySlugChange } from '@/lib/editorGuideSlug'
import { titleChange } from '@/lib/editorGuideTitle'
import { phaseEDay5Midday } from '@/lib/phaseEDay5Midday'

export function phaseEDay5Check() {
  const guide = editorGuide()
  const slug = citySlugChange('glendale', 'glendale-ca')
  const title = titleChange({ title: 'Glendale', slug: 'glendale' }, 'Glendale offices')
  const midday = phaseEDay5Midday()
  const frames = editorGuideFrames()
  const blocked = cityPublishErrors({ status: 'published', title: '', h1: '', content: '' })
  return {
    owner: canPublishCity({ adminRole: 'owner' }),
    manager: canPublishCity({ adminRole: 'content-manager' }),
    moderator: canPublishCity({ adminRole: 'moderator' }),
    hire: guide.hire,
    publishSteps: guide.publish.length,
    blocked: blocked.length > 0,
    titleKeepsSlug: title.slug === 'glendale' && title.title === 'Glendale offices',
    seo: editorSeoLabels().join(', '),
    fromPath: slug?.fromPath ?? '',
    toPath: slug?.toPath ?? '',
    status: slug?.statusCode ?? 0,
    legal: editorGuideOmitsLegal(editorGuideText()),
    shots: editorGuideShotHost,
    draft: midday.draft,
    redirect: midday.redirectStatus === 301 && midday.redirectFrom === '/offices/glendale',
    statistics: midday.statisticsOwner === true && midday.statisticsSignups === 3,
    matches: seoBlockMatchesScreen(),
    monday: frames.screens.join(','),
    phone: frames.columns.includes('grid-cols-1'),
    desktop: frames.columns.includes('md:grid-cols-2'),
  }
}
