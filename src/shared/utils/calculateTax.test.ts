import { describe, it, expect } from 'vitest'
import { calculateTax } from './calculateTax'

describe('calculateTax', () => {
  it ('should calculate 10% tax of 100', () => {
    // Arrange
    const amount = 100
    const taxRate = 10

    // Act
    const result = calculateTax(amount, taxRate)

    // Assert
    expect(result).toBe(10)
  })
  it ('should calculate 15% tax of 200', () => {
    // Arrange
    const amount = 200
    const taxRate = 15

    // Act
    const result = calculateTax(amount, taxRate)

    // Assert
    expect(result).toBe(30)
  })
  it ('should calculate 0% tax of 100', () => {
    // Arrange
    const amount = 100
    const taxRate = 0

    // Act
    const result = calculateTax(amount, taxRate)

    // Assert
    expect(result).toBe(0)
  })
  it ('should return 0 tax with negative amount', () => {
    // Arrange
    const amount = -100
    const taxRate = 10

    // Act
    const result = calculateTax(amount, taxRate)

    // Assert
    expect(result).toBe(0)
  })
})
