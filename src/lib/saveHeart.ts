'use client'

import { useLayoutEffect, useSyncExternalStore } from 'react'

import { favoriteCopy } from '@/lib/favoriteCopy'
import { listingSlugFromHref } from '@/lib/favoriteSlug'

const savedSlugs = new Set<string>()
const chosen = new Map<string, boolean>()
const listeners = new Set<() => void>()
const pending = new Map<string, Promise<unknown>>()

function emit() {
  listeners.forEach((listener) => listener())
}

function sameSlugs(next: Set<string>) {
  if (next.size !== savedSlugs.size) return false
  for (const slug of next) {
    if (!savedSlugs.has(slug)) return false
  }
  return true
}

export function primeSavedHearts(slugs: string[]) {
  const next = new Set(slugs.filter(Boolean))
  for (const [slug, on] of chosen) {
    if (on) next.add(slug)
    else next.delete(slug)
  }
  if (sameSlugs(next)) return
  savedSlugs.clear()
  for (const slug of next) savedSlugs.add(slug)
  emit()
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function read(slug: string) {
  return Boolean(slug) && savedSlugs.has(slug)
}

export function SavedHeartSync({ slugs }: { slugs: string[] }) {
  const key = slugs.join('\n')
  useLayoutEffect(() => {
    primeSavedHearts(key ? key.split('\n') : [])
  }, [key])
  return null
}

export function useSavedHeart(href: string) {
  const slug = listingSlugFromHref(href)
  const saved = useSyncExternalStore(subscribe, () => read(slug), () => false)

  function toggle() {
    if (!slug) return toggleHeart(href)
    const next = !savedSlugs.has(slug)
    chosen.set(slug, next)
    if (next) savedSlugs.add(slug)
    else savedSlugs.delete(slug)
    emit()
    const earlier = pending.get(slug) ?? Promise.resolve()
    const run = earlier.then(async () => {
      const result = await toggleHeart(href)
      if (chosen.get(slug) !== next) return result
      if (!result.ok) {
        chosen.delete(slug)
        if (next) savedSlugs.delete(slug)
        else savedSlugs.add(slug)
        emit()
        return result
      }
      chosen.set(slug, result.saved)
      if (result.saved) savedSlugs.add(slug)
      else savedSlugs.delete(slug)
      emit()
      return result
    })
    pending.set(
      slug,
      run.then(
        () => undefined,
        () => undefined,
      ),
    )
    return run
  }

  return { saved, toggle }
}

export async function saveHeart(href: string) {
  const slug = listingSlugFromHref(href)
  if (!slug) return { ok: false as const, message: favoriteCopy.missing }
  const { saveListingFavorite } = await import('@/lib/favoriteActions')
  return saveListingFavorite(slug)
}

export async function toggleHeart(href: string) {
  const slug = listingSlugFromHref(href)
  if (!slug) return { ok: false as const, saved: false, message: favoriteCopy.missing }
  const { toggleListingFavorite } = await import('@/lib/favoriteActions')
  return toggleListingFavorite(slug)
}
