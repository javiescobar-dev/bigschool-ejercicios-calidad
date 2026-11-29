import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { LikeButton } from './LikeButton'

describe('LikeButton Integration', () => {
    it('should increment likes on click', async () => {
        // Arrange
        const user = userEvent.setup()
        render(<LikeButton />)

        // Act
        await user.click(screen.getByRole('button', { name: /like \(0\)/i }))

        // Assert
        expect(screen.getByRole('button', { name: /like \(1\)/i })).toBeInTheDocument()

        // Act
        await user.click(screen.getByRole('button', { name: /like \(1\)/i }))

        // Assert
        expect(screen.getByRole('button', { name: /like \(2\)/i })).toBeInTheDocument()
    })
})
