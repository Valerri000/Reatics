import { describe, expect, it } from 'vitest'

import { migrationRedirect } from '@/lib/migrationRedirect'

describe('migration redirect', () => {
  it('builds one 301 from an old path to a Reatics path', () => {
    expect(migrationRedirect(' /offices/glendale ', ' /glendale ')).toEqual({
      fromPath: '/offices/glendale',
      toPath: '/glendale',
      statusCode: 301,
    })
    expect(migrationRedirect('/glendale', '/glendale')).toBeNull()
    expect(migrationRedirect('', '/glendale')).toBeNull()
  })
})
