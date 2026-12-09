import { describe, expect, it } from 'vitest'

import { redirectEditableFields } from '@/lib/redirectEditable'

describe('redirect editable', () => {
  it('keeps the from path, the to path, and the status editable', () => {
    expect(redirectEditableFields()).toEqual(['fromPath', 'toPath', 'statusCode'])
  })
})
