import { describe, it, expect } from 'vitest'
import { calculateSubtotal } from './calculateSubtotal'

describe('calculateSubtotal', () => {
  it('should sum price × quantity of all items', () => {
    // Arrange
    const items = [{price: 10, quantity: 2}, {price: 5.50, quantity: 1}];

    // Act
    const result = calculateSubtotal(items);

    // Assert
    expect(result).toBe(25.50)
  })

  it('should return 0 for an empty array', () => {
    const items: any[] = [];
    const result = calculateSubtotal(items);

    expect(result).toBe(0);
  })

  it('should pass with decimals', () => {
    const items = [{price: 0.1, quantity: 1}, {price: 0.2, quantity: 1}];
    const result = calculateSubtotal(items);

    expect(result).toBeCloseTo(0.3);
  })
})
