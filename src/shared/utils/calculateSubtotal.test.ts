import { describe, it, expect } from 'vitest'
import { calculateSubtotal } from './calculateSubtotal'
import type { CartItem } from '../types'

describe('calculateSubtotal', () => {
  const createItem = (overrides: Partial<CartItem> = {}): CartItem => ({
    id: '1',
    name: 'Laptop',
    description: 'High-performance',
    price: 100,
    emoji: '💻',
    quantity: 1,
    ...overrides,
  })

  it('should return 0 for empty cart', () => {
    const items: CartItem[] = []
    expect(calculateSubtotal(items)).toBe(0)
  })

  it('should calculate subtotal for single item', () => {
    const items: CartItem[] = [createItem({ price: 999.99, quantity: 1 })]
    expect(calculateSubtotal(items)).toBe(999.99)
  })

  it('should calculate subtotal for multiple quantities of same item', () => {
    const items: CartItem[] = [createItem({ price: 29.99, quantity: 3 })]
    expect(calculateSubtotal(items)).toBe(89.97)
  })

  it('should calculate subtotal for multiple different items', () => {
    const items: CartItem[] = [
      createItem({ id: '1', price: 999.99, quantity: 1 }),
      createItem({ id: '2', price: 29.99, quantity: 2 }),
    ]
    expect(calculateSubtotal(items)).toBe(1059.97)
  })

  it('should throw when items is null', () => {
    expect(() => calculateSubtotal(null as unknown as CartItem[])).toThrow('Items array is required')
  })

  it('should throw when an item is null', () => {
    const items = [null] as unknown as CartItem[]
    expect(() => calculateSubtotal(items)).toThrow('Item cannot be null')
  })

  it('should throw when quantity is negative', () => {
    const items: CartItem[] = [createItem({ quantity: -10 })]
    expect(() => calculateSubtotal(items)).toThrow('Quantity cannot be negative')
  })

  it('should throw when price is negative', () => {
    const items: CartItem[] = [createItem({ price: -999.99 })]
    expect(() => calculateSubtotal(items)).toThrow('Price cannot be negative')
  })
})
