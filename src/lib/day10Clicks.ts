import { day9ReviewHost } from '@/lib/day9Ownership'

export const day10Clicks = [
  '/',
  '/map',
  '/listings/201-n-brand',
  '/statistics',
  '/listings/brand-glendale',
] as const

export function day10ClickList() {
  return day10Clicks.map((path) => `${day9ReviewHost}${path}`)
}
