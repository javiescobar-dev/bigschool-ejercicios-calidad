import { businessRules } from '../constants/businessRules'

export function calculateShippingCost(subtotal: number): number {
  if (subtotal <= 0) return 0
  if (subtotal >= businessRules.freeShipping.threshold) return 0
  return businessRules.freeShipping.standardCost
}
