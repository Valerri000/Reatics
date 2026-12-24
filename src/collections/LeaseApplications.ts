import type { CollectionConfig } from 'payload'

import { recordDelete } from '@/lib/audit'
import { isStaff } from '@/lib/roles'

export const LeaseApplications: CollectionConfig = {
  slug: 'lease-applications',
  admin: {
    defaultColumns: ['deal', 'listing', 'seeker'],
  },
  access: {
    read: ({ req: { user } }) => isStaff(user),
    create: ({ req: { user } }) => isStaff(user),
    update: ({ req: { user } }) => isStaff(user),
    delete: ({ req: { user } }) => isStaff(user),
  },
  hooks: {
    afterDelete: [recordDelete],
  },
  fields: [
    {
      name: 'deal',
      type: 'relationship',
      relationTo: 'deals',
    },
    {
      name: 'listing',
      type: 'relationship',
      relationTo: 'listings',
    },
    {
      name: 'seeker',
      type: 'relationship',
      relationTo: 'users',
    },
    {
      name: 'packet',
      type: 'textarea',
    },
    {
      name: 'authorized',
      type: 'checkbox',
      defaultValue: false,
    },
  ],
}
