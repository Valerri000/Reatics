import { describe, expect, it } from 'vitest'

import { catalogFromPlaces, enteredPlace, matchedParts, placeSuggestions, searchCatalog } from '@/lib/placeSuggestions'

const catalog = {
  cities: ['Glendale', 'Pasadena', 'Goleta', 'Los Angeles'],
  addresses: [
    '201 N Brand Blvd',
    '450 N Brand Blvd',
    '707 S Grady Way',
    '168 W Green St',
    '10260 SW Greenburg Road',
    '303 N Glenoaks Blvd',
    '4500 Park Granada',
    '700 S Flower St',
  ],
}

describe('place suggestions', () => {
  it('lists every matching city and address', () => {
    const matches = placeSuggestions('g', catalog)
    expect(matches.cities).toEqual(['Glendale', 'Goleta', 'Los Angeles'])
    expect(matches.addresses).toEqual([
      '10260 SW Greenburg Road',
      '168 W Green St',
      '303 N Glenoaks Blvd',
      '4500 Park Granada',
      '707 S Grady Way',
    ])
    expect(placeSuggestions('   ', catalog)).toEqual({ cities: [], addresses: [] })
    expect(placeSuggestions('brand', catalog).addresses).toEqual(['201 N Brand Blvd', '450 N Brand Blvd'])
    expect(enteredPlace('glen', catalog)).toBe('Glendale')
    expect(enteredPlace('201 N Brand Blvd', catalog)).toBe('201 N Brand Blvd')
    expect(enteredPlace('nowhere', catalog)).toBe('nowhere')
    expect(matchedParts('Los Angeles', 'los')).toEqual([
      { text: 'Los', match: true },
      { text: ' Angeles', match: false },
    ])
    expect(matchedParts('260 S Los Robles Ave', 'los')).toEqual([
      { text: '260 S ', match: false },
      { text: 'Los', match: true },
      { text: ' Robles Ave', match: false },
    ])
  })

  it('builds the homepage list from city names and street addresses', () => {
    expect(
      catalogFromPlaces(
        [{ title: 'Glendale' }, { title: '  ' }],
        [{ city: 'Pasadena', street: '201 N Brand Blvd', state: 'CA', postalCode: '91203' }],
      ),
    ).toEqual({
      cities: ['Glendale', 'Pasadena'],
      addresses: ['201 N Brand Blvd'],
    })
  })

  it('adds state and ZIP to the coworking search list', () => {
    expect(
      searchCatalog([{ city: 'Glendale', street: '201 N Brand Blvd', state: 'CA', postalCode: '91203' }]),
    ).toEqual({
      cities: ['Glendale'],
      addresses: ['201 N Brand Blvd', '91203', 'CA'],
    })
  })
})
