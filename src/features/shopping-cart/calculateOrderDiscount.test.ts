import { describe, it, expect } from 'vitest'
import { calculateOrderDiscount } from './calculateOrderDiscount'

describe('calculateOrderDiscount', () => {
  it('should return 0 for value below threshold', () => {
    expect(calculateOrderDiscount(50)).toBe(0)
  })

  it('should return discount for value above threshold', () => {
    expect(calculateOrderDiscount(150)).toBe(22.5) // 150 * 0.15
  })

  it ('should return discount for value exactly at threshold', () => {
    expect(calculateOrderDiscount(100)).toBe(15) // 100 * 0.15
  })

  it ('should return discount for value just below threshold', () => {
    expect(calculateOrderDiscount(99.99)).toBe(0)
  })
})
