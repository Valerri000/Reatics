import type { CollectionConfig } from 'payload'

import { recordDelete } from '@/lib/audit'
import { isStaff } from '@/lib/roles'

export const Deals: CollectionConfig = {
  slug: 'deals',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'company', 'listing'],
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
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'company',
      type: 'relationship',
      relationTo: 'companies',
    },
    {
      name: 'listing',
      type: 'relationship',
      relationTo: 'listings',
    },
    {
      name: 'status',
      type: 'text',
    },
    {
      name: 'decision',
      type: 'select',
      options: [
        { label: 'Approved', value: 'approved' },
        { label: 'Declined', value: 'declined' },
      ],
    },
    {
      name: 'decidedBy',
      type: 'relationship',
      relationTo: 'users',
    },
    {
      name: 'leaseFinal',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'envelopeId',
      type: 'text',
    },
  ],
}
