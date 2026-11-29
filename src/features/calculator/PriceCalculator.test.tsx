import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { PriceCalculator } from './PriceCalculator'

describe('PriceCalculator Integration', () => {
    it('should calculate the correct total price', async () => {
        // Arrange
        const user = userEvent.setup()
        render(<PriceCalculator />)

        // Act
        await user.type(screen.getByLabelText(/quantity/i), '3')
        await user.type(screen.getByLabelText(/unit price/i), '10.50')

        // Assert
        expect(screen.getByText('Total: $31.50')).toBeInTheDocument()
    })
    it('should handle empty inputs and display total as $0.00', async () => {
        // Arrange
        const user = userEvent.setup()
        render(<PriceCalculator />)

        //Assert
        expect(screen.getByText('Total: $0.00')).toBeInTheDocument()
    })
})
