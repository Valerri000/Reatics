export const phaseDWalkSteps = ['sign up', 'dashboard', 'add-listing wizard'] as const

export function phaseDWalk() {
  return [...phaseDWalkSteps]
}
