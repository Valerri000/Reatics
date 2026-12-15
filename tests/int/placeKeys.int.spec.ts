import { describe, expect, it } from 'vitest'

import { placeKeyAction, placeOptions, shownPlace, stepPlaceIndex } from '@/lib/placeKeys'

describe('place suggestion keys', () => {
  it('moves down and up through the visible examples', () => {
    const options = placeOptions('lo', {
      cities: ['Los Angeles'],
      addresses: ['260 S Los Robles Ave', '700 S Flower St'],
    })
    expect(options).toEqual(['Los Angeles', '260 S Los Robles Ave', '700 S Flower St'])
    expect(stepPlaceIndex(-1, options.length, 'ArrowDown')).toBe(0)
    expect(stepPlaceIndex(0, options.length, 'ArrowDown')).toBe(1)
    expect(stepPlaceIndex(2, options.length, 'ArrowDown')).toBe(2)
    expect(stepPlaceIndex(1, options.length, 'ArrowUp')).toBe(0)
    expect(stepPlaceIndex(0, options.length, 'ArrowUp')).toBe(0)
    expect(stepPlaceIndex(-1, options.length, 'ArrowUp')).toBe(2)
    expect(placeKeyAction('Enter', 1, options)).toEqual({ type: 'pick', value: '260 S Los Robles Ave' })
    expect(placeKeyAction('Enter', -1, options)).toEqual({ type: 'ignore' })
    expect(shownPlace('lo', 1, options)).toBe('260 S Los Robles Ave')
    expect(shownPlace('lo', -1, options)).toBe('lo')
  })
})
