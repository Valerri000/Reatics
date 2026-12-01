import React from 'react'
import type { Metadata } from 'next'

import { HelpPage } from '@/components/help/HelpPage'

export const metadata: Metadata = {
  title: 'Help',
}

export default function Page() {
  return <HelpPage />
}
