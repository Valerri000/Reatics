export function securityNoteText() {
  return [
    'The password is stored as a hash.',
    'There is no card number field.',
    'Five failed sign-ins lock the account for 15 minutes.',
    'A session lasts at most 8 hours.',
    'The site ends it after 30 minutes with no activity.',
    'This account is locked. Try again in 15 minutes.',
    'Only an owner can read the audit log.',
    'Only an owner can read statistics.',
    'Opening the statistics screen does not change a record.',
    'The audit log stores the time, the actor, the action, and the target.',
    'Audit rows are kept for 24 months.',
    'A listing publish is the approval stored on the listing.',
    'Billing and admin actions that Phase D already logs stay in that log.',
    'They are not copied into the audit log.',
    'A deletion request removes the person\'s profile and their messages.',
    'Stripe keeps its own billing records.',
  ].join('\n')
}
