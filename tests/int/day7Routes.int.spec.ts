import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('day 7 routes', () => {
  it('publishes the directory, the broker page, and the help page', () => {
    const directory = readFileSync('src/app/(frontend)/[...slug]/page.tsx', 'utf8')
    const broker = readFileSync('src/app/(frontend)/brokers/[id]/page.tsx', 'utf8')
    const help = readFileSync('src/app/(frontend)/help/page.tsx', 'utf8')
    const account = readFileSync('src/app/(frontend)/account/[section]/page.tsx', 'utf8')
    expect(directory).toContain('loadPublicBrokers')
    expect(broker).toContain('loadPublicBroker')
    expect(help).toContain('HelpPage')
    expect(account).toContain('SeekerDashboard')
    expect(account).toContain('BrokerDashboard')
    expect(account).toContain("section === 'dashboard'")
  })
})
