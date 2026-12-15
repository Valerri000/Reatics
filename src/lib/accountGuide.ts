export type GuideStep = {
  text: string
  href: string
  label: string
}

export type AccountGuideCopy = {
  heading: string
  intro: string
  steps: GuideStep[]
}

export function accountGuide(role?: string | null, verified?: boolean | null): AccountGuideCopy | null {
  if (role === 'broker') return brokerGuide
  if (role === 'owner') return ownerGuide
  if (role === 'broker-owner') return brokerOwnerGuide
  if (role === 'coworking') return verified ? coworkingReadyGuide : coworkingGuide
  if (role === 'space-seeker') return seekerGuide
  return null
}

const brokerGuide: AccountGuideCopy = {
  heading: 'Broker',
  intro: 'List property for clients, then appear in Find a broker after the plan is active and an owner admin checks your DRE number.',
  steps: [
    { text: 'Add your photo, name, title, bio, phones, company, markets, and property types.', href: '/account/profile', label: 'Open your profile' },
    { text: 'Buy the $129 monthly plan. A listing stays closed until that plan is active.', href: '/plans', label: 'Purchase a plan' },
    { text: 'After the plan is active, publish the spaces you represent.', href: '/account/listings', label: 'Go to your listings' },
    { text: 'Messages sent about your listings collect here.', href: '/account/inquiries', label: 'Open inquiries' },
    { text: 'Find a broker shows this account only after an owner admin checks DRE validated.', href: '/brokers', label: 'View the directory' },
  ],
}

const ownerGuide: AccountGuideCopy = {
  heading: 'Owner with listings',
  intro: 'List property you own. Find a broker is for broker accounts, so this account stays off that page.',
  steps: [
    { text: 'Add your photo, name, title, bio, phones, company, markets, and property types.', href: '/account/profile', label: 'Open your profile' },
    { text: 'Buy the $129 monthly plan. A listing stays closed until that plan is active.', href: '/plans', label: 'Purchase a plan' },
    { text: 'After the plan is active, publish your properties.', href: '/account/listings', label: 'Go to your listings' },
    { text: 'Messages sent about your listings collect here.', href: '/account/inquiries', label: 'Open inquiries' },
  ],
}

const brokerOwnerGuide: AccountGuideCopy = {
  heading: 'Broker and owner',
  intro: 'You can list property and appear in Find a broker. The directory waits for an active $129 plan and a checked DRE number.',
  steps: [
    { text: 'Add your photo, name, title, bio, phones, company, markets, and property types.', href: '/account/profile', label: 'Open your profile' },
    { text: 'Buy the $129 monthly plan. A listing stays closed until that plan is active.', href: '/plans', label: 'Purchase a plan' },
    { text: 'After the plan is active, publish your properties.', href: '/account/listings', label: 'Go to your listings' },
    { text: 'Messages sent about your listings collect here.', href: '/account/inquiries', label: 'Open inquiries' },
    { text: 'Find a broker shows this account only after an owner admin checks DRE validated.', href: '/brokers', label: 'View the directory' },
  ],
}

const coworkingGuide: AccountGuideCopy = {
  heading: 'Coworking provider',
  intro: 'This account is unverified. A verification link was sent to your email. Open that link, or an owner admin verifies this account in the admin.',
  steps: [
    { text: 'Add your photo, name, company, and a short description of the workspace.', href: '/account/profile', label: 'Open your profile' },
    { text: 'After verification, My listings appears in the account menu and you can add a space.', href: '/account/listings', label: 'Go to your listings' },
    { text: 'Visitors call 1-888-518-9168. The referral form on the listing stores a lead for the office.', href: '/coworking', label: 'Open the coworking page' },
  ],
}

const coworkingReadyGuide: AccountGuideCopy = {
  heading: 'Coworking provider',
  intro: 'This account is verified. You can add a space. There is no monthly plan. Your phone and email stay off the public listing.',
  steps: [
    { text: 'Add your photo, name, company, and a short description of the workspace.', href: '/account/profile', label: 'Open your profile' },
    { text: 'My listings is open. Add the spaces you represent.', href: '/account/listings', label: 'Go to your listings' },
    { text: 'Visitors call 1-888-518-9168. The referral form on the listing stores a lead for the office.', href: '/coworking', label: 'Open the coworking page' },
  ],
}

const seekerGuide: AccountGuideCopy = {
  heading: 'Space seeker',
  intro: 'Search for space, save what you want to revisit, and keep brokers you may contact.',
  steps: [
    { text: 'Search by place and property type.', href: '/map', label: 'Open the map' },
    { text: 'Keep listings you want to come back to.', href: '/account/favorites', label: 'Open favorites' },
    { text: 'Save a search, then turn on an alert for new matches.', href: '/account/searches', label: 'Open saved searches' },
    { text: 'Keep brokers you want to reach.', href: '/account/saved-brokers', label: 'Open saved brokers' },
    { text: 'Your name and contact details live on your profile.', href: '/account/profile', label: 'Open your profile' },
  ],
}
