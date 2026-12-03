import type { CollectionConfig } from 'payload'

import { recordDelete } from '@/lib/audit'
import { referralFeePercent, referralStatuses } from '@/lib/referralRecord'
import { canBill } from '@/lib/roles'

export const Referrals: CollectionConfig = {
  slug: 'referrals',
  labels: {
    singular: 'Referral',
    plural: 'Referrals',
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'status', 'feePercent', 'createdAt'],
  },
  access: {
    admin: ({ req: { user } }) => canBill(user),
    read: ({ req: { user } }) => canBill(user),
    create: () => true,
    update: ({ req: { user } }) => canBill(user),
    delete: ({ req: { user } }) => canBill(user),
  },
  hooks: {
    afterDelete: [recordDelete],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'email',
      type: 'email',
      required: true,
    },
    {
      name: 'message',
      type: 'textarea',
      required: true,
    },
    {
      name: 'listing',
      type: 'relationship',
      relationTo: 'listings',
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'received',
      options: referralStatuses.map((value) => ({ label: value, value })),
    },
    {
      name: 'feePercent',
      type: 'number',
      required: true,
      defaultValue: referralFeePercent,
    },
  ],
}
