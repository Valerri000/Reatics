export function redirectDifference(oldPaths: string[], rows: { fromPath: string }[]) {
  const old = [...new Set(oldPaths.map((path) => path.trim()).filter(Boolean))].sort()
  const have = new Set(rows.map((row) => row.fromPath))
  const known = new Set(old)
  const missing = old.filter((path) => !have.has(path))
  const extra = [...new Set(rows.map((row) => row.fromPath))].filter((path) => !known.has(path)).sort()
  return {
    oldUrls: old.length,
    redirects: rows.length,
    missing,
    extra,
  }
}
