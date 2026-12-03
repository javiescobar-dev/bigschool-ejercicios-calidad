import { describe, it, expect, beforeEach } from 'vitest'
import { calculateAbandonmentRate, calculateConversionRate, getConversionStatus, incrementMetric, getMetric, setMetric } from './cartMetrics'

describe('Cart Metrics', () => {
    beforeEach(() => {
        localStorage.clear() // Clear localStorage before each test to ensure a clean state
    })

    it ('should calculate abandonement rate correctly', () => {
        const addToCartCount = 5
        const checkoutCount = 1
        expect(calculateAbandonmentRate(addToCartCount, checkoutCount)).toBe(80) // Expected abandonment rate
    })

    it ('should calculate abandonment rate as 0 when no add to cart actions', () => {
        const addToCartCount = 0
        const checkoutCount = 0
        expect(calculateAbandonmentRate(addToCartCount, checkoutCount)).toBe(0) // Expected abandonment rate
    })

    it ('should calculate conversion rate correctly', () => {
        const addToCartCount = 47
        const checkoutCount = 12
        expect(calculateConversionRate(addToCartCount, checkoutCount)).toBeCloseTo(25.53) // Expected conversion rate
    })

    it ('should calculate conversion rate as 0 when no checkout actions', () => {
        const addToCartCount = 0
        const checkoutCount = 0
        expect(calculateConversionRate(addToCartCount, checkoutCount)).toBe(0) // Expected conversion rate
    })

    it ('should get proper conversion status based on conversion rate', () => {
        expect(getConversionStatus(30)).toBe('🟢 EXCELENTE') // Expected status for 30% conversion rate
        expect(getConversionStatus(29.9)).toBe('🟡 NORMAL') // Expected status for 29.9% conversion rate
        expect(getConversionStatus(10)).toBe('🟡 NORMAL') // Expected status for 10% conversion rate
        expect(getConversionStatus(9.9)).toBe('🔴 CRÍTICO') // Expected status for 9.9% conversion rate
    })

    it ('should increase metrics when add to cart and checkout actions are performed', () => {
        incrementMetric('cartStartedCount')
        incrementMetric('checkoutCount')
        expect(getMetric('cartStartedCount')).toBe(1)
        expect(getMetric('checkoutCount')).toBe(1)
    })

    it ('should return 0 for metrics that have not been incremented', () => {
        expect(getMetric('cartStartedCount')).toBe(0)
        expect(getMetric('checkoutCount')).toBe(0)
    })

    it ('should handle multiple increments correctly', () => {
        incrementMetric('cartStartedCount')
        incrementMetric('cartStartedCount')
        incrementMetric('checkoutCount')
        expect(getMetric('cartStartedCount')).toBe(2)
        expect(getMetric('checkoutCount')).toBe(1)
    })

    it ('should set metrics correctly', () => {
        setMetric('cartStartedCount', 5)
        setMetric('checkoutCount', 2)
        expect(getMetric('cartStartedCount')).toBe(5)
        expect(getMetric('checkoutCount')).toBe(2)
    })
})
