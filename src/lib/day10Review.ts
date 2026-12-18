import { day9Review } from '@/lib/day9Review'

export const day10Corrections = [] as const

export const day10ScopeChanges = [] as const

export function day10Review() {
  const walk = day9Review()
  return {
    draft: walk.draft,
    statistics: walk.statistics,
    redirect: walk.redirect,
    corrections: day10Corrections.length,
    scopeChanges: day10ScopeChanges.length,
  }
}
