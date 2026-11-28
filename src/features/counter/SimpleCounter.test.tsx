import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { SimpleCounter } from './SimpleCounter'

describe('SimpleCounter', () => {
  it('should increment count when button is clicked', () => {
    // Arrange
    render(<SimpleCounter />)
    const button = screen.getByRole('button', { name: /increment/i })

    // Act
    fireEvent.click(button)

    // Assert
    expect(screen.getByTestId('count-display')).toHaveTextContent('Count: 1')
  })
  it('should display initial count as 0', () => {
    render(<SimpleCounter />)
    expect(screen.getByTestId('count-display')).toHaveTextContent('Count: 0')
  })
})
