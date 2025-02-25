import { compareAlphanumeric } from '../src/sortingFns'

describe('sortingUtils', () => {
  it.each([
    { a: '', b: '', expected: 0 },
    { a: 'a', b: 'b', expected: -1 },
    { a: '00', b: '0', expected: 1 },
    { a: '001', b: '01', expected: -1 },
    { a: '1', b: '10', expected: -1 },
    { a: '10', b: '100', expected: -1 },
    { a: 'a9', b: 'a10', expected: -1 },
    { a: '6', b: '16', expected: -1 },
    { a: 'iphone6', b: 'iphone16', expected: -1 },
    { a: '192.168.1.7', b: '192.168.1.17', expected: -1 },
  ])('compares "$a" and "$b"', ({ a, b, expected }) => {
    expect(compareAlphanumeric(a, b)).toBe(expected)
  })
})
