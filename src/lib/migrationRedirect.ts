export type MigrationRedirect = {
  fromPath: string
  toPath: string
  statusCode: 301
}

export function migrationRedirect(fromPath: string, toPath: string): MigrationRedirect | null {
  const from = fromPath.trim()
  const to = toPath.trim()
  if (!from.startsWith('/') || !to.startsWith('/') || from === to) return null
  return { fromPath: from, toPath: to, statusCode: 301 }
}
