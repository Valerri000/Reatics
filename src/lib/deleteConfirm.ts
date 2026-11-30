export const deleteSearchPrompt = 'Delete this saved search?'
export const deleteAlertPrompt = 'Delete this alert?'

export function confirmedDelete(confirmed: boolean) {
  return confirmed === true
}
