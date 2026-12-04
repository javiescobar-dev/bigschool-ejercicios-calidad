import { describe, it, expect } from 'vitest'
import { calculateShippingCost } from './shipping'

describe('shipping', () => {
  it ('should return 0 with subtotal lesser or equal to 0', () => {
    expect(calculateShippingCost(0)).toBe(0)
    expect(calculateShippingCost(-1)).toBe(0)
  })

  it ('should return 0 with subtotal bigger or equal to 100', () => {
    expect(calculateShippingCost(100)).toBe(0)
    expect(calculateShippingCost(150)).toBe(0)
  })

  it ('should return 9.99 if subtotal is in between 0.1 and 99.9', () => {
    expect(calculateShippingCost(0.1)).toBe(9.99)
    expect(calculateShippingCost(99.9)).toBe(9.99)
  })
})
