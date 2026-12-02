import type { DiscountStrategy } from './DiscountStrategy'
import { businessRules } from '../constants/businessRules'


export class LoyaltyPointsDiscountStrategy implements DiscountStrategy {
    private points: number

    constructor(points: number) {
        this.points = points
    }

    calculate(subtotal: number): number {
        if (this.points >= businessRules.loyaltyPointsDiscount.threshold) {
            return subtotal * businessRules.loyaltyPointsDiscount.percentage
        }
        return 0
    }

    getDescription(): string {
        return `Loyalty discount: ${businessRules.loyaltyPointsDiscount.percentage * 100}% off for ${businessRules.loyaltyPointsDiscount.threshold}+ points`
    }
}
