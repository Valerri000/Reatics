export const accountStandings = ['active', 'blocked', 'suspended'] as const

export type AccountStanding = (typeof accountStandings)[number]

export function nextStanding(choice: 'block' | 'suspend' | 'restore'): AccountStanding {
  if (choice === 'block') return 'blocked'
  if (choice === 'suspend') return 'suspended'
  return 'active'
}

export function standingBlocksEntry(standing?: string | null) {
  return standing === 'blocked' || standing === 'suspended'
}
