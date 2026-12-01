export const BUSINESS_RULES = {
  orderDiscount: {
    threshold: 100,
    rate: 0.15,
  },
  bulkDiscount: {
    threshold: 5,
    rate: 0.10,
  },
  freeShipping: {
    threshold: 100,
  },
} as const
