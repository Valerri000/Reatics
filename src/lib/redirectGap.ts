export function redirectGapLines(diff: { missing: string[]; extra: string[] }) {
  return [...diff.missing.map((path) => `missing ${path}`), ...diff.extra.map((path) => `extra ${path}`)]
}
