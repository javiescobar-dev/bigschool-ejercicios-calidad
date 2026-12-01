import { BUSINESS_RULES } from '@shared/constants/businessRules'

export function calculateOrderDiscount(subtotal: number): number {
  if (subtotal >= BUSINESS_RULES.orderDiscount.threshold) {
    return subtotal * BUSINESS_RULES.orderDiscount.rate
  }
  return 0
}
