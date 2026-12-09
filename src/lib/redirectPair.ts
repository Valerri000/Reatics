import type { MigrationRedirect } from '@/lib/migrationRedirect'

export function redirectIsOneToOne(rows: MigrationRedirect[]) {
  const froms = rows.map((row) => row.fromPath)
  return (
    froms.length === new Set(froms).size &&
    rows.every((row) => row.fromPath !== row.toPath && row.statusCode === 301)
  )
}
