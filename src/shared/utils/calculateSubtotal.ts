import type { CartItem } from '../types'

export function calculateSubtotal(items: CartItem[]): number {
  if (items === null || items === undefined) {
    throw new Error('Items array is required')
  }

  for (const item of items) {
    if (item === null || item === undefined) {
      throw new Error('Item cannot be null')
    }

    if (item.quantity < 0) {
      throw new Error('Quantity cannot be negative')
    }

    if (item.price < 0) {
      throw new Error('Price cannot be negative')
    }
  }

  return items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
}
