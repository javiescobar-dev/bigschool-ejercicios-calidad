import { describe, it, expect } from 'vitest'
import { LoyaltyPointsDiscountStrategy } from './LoyaltyPointsDiscountStrategy'

describe('LoyaltyPointsDiscountStrategy', () => {
    it ('should return 0 discount when points are below threshold', () => {
        const loyaltyPoints = 999
        const strategy = new LoyaltyPointsDiscountStrategy(loyaltyPoints)
        expect(strategy.calculate(50)).toBe(0)
        expect(strategy.calculate(999)).toBe(0)
    })

    it ('should calculate 5% discount when points are at or above threshold', () => {
        const strategy = new LoyaltyPointsDiscountStrategy(1000)
        expect(strategy.calculate(1000)).toBe(50) // 1000 * 0.05
        expect(strategy.calculate(2000)).toBe(100) // 2000 * 0.05

        const strategyAboveThreshold = new LoyaltyPointsDiscountStrategy(1500)
        expect(strategyAboveThreshold.calculate(1000)).toBe(50) // 1000 * 0.05
        expect(strategyAboveThreshold.calculate(2000)).toBe(100) // 2000 * 0.05
    })

    it ('should include discount details in description', () => {
        const strategy = new LoyaltyPointsDiscountStrategy(1000)
        const description = strategy.getDescription()
        expect(description).toContain('Loyalty discount')
        expect(description).toContain('5%')
        expect(description).toContain('1000+ points')
    })
})
