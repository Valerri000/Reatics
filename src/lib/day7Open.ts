export type Day7Result = {
  id: string
  passed: boolean
}

export function openChecks(results: Day7Result[]) {
  return results.filter((result) => !result.passed).map((result) => result.id)
}
