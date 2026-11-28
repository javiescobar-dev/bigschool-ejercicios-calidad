export interface CartItem {
  price: number
  quantity: number
}

export function calculateSubtotal(items: CartItem[]): number {
  return items.reduce((acumulado, item) => acumulado + (item.price * item.quantity), 0)
}
