import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { CartSummary } from './CartSummary'
import userEvent from '@testing-library/user-event'

describe('CartSummary', () => {
  it('should display formatted subtotal', () => {
    const handleCheckout = vi.fn()
    render(<CartSummary subtotal={1059.97} onCheckout={handleCheckout} />)
    expect(screen.getByText('Subtotal')).toBeInTheDocument()
    expect(screen.getByText('$1,059.97')).toBeInTheDocument()
    // Total will be different due to 15% discount
  })

  it('should display discount as $0.00 when subtotal is 0', () => {
    const handleCheckout = vi.fn()
    render(<CartSummary subtotal={0} onCheckout={handleCheckout} />)
    expect(screen.getByText('Discount')).toBeInTheDocument()
    expect(screen.getByText('-$0.00')).toBeInTheDocument()
  })

  it('should display total matching subtotal when no discount', () => {
    const handleCheckout = vi.fn()
    render(<CartSummary subtotal={50} onCheckout={handleCheckout} />)
    expect(screen.getByText('Total')).toBeInTheDocument()
    // Under $100, no discount applied
    expect(screen.getAllByText('$50.00')).toHaveLength(2)
  })

  it('should apply 15% discount for orders $100+', () => {
    const handleCheckout = vi.fn()
    render(<CartSummary subtotal={100} onCheckout={handleCheckout} />)
    expect(screen.getByText('$100.00')).toBeInTheDocument() // Subtotal
    expect(screen.getByText('-$15.00')).toBeInTheDocument() // 15% discount
    expect(screen.getByText('$85.00')).toBeInTheDocument() // Total after discount
  })

  it('should render checkout button', () => {
    const handleCheckout = vi.fn()
    render(<CartSummary subtotal={100} onCheckout={handleCheckout} />)
    expect(screen.getByRole('button', { name: /proceed to checkout/i })).toBeInTheDocument()
  })

  it('should disable checkout button when subtotal is 0', () => {
    const handleCheckout = vi.fn()
    render(<CartSummary subtotal={0} onCheckout={handleCheckout} />)
    const button = screen.getByRole('button', { name: /proceed to checkout/i })
    expect(button).toBeDisabled()
  })

  it('should enable checkout button when subtotal is greater than 0', () => {
    const handleCheckout = vi.fn()
    render(<CartSummary subtotal={100} onCheckout={handleCheckout} />)
    const button = screen.getByRole('button', { name: /proceed to checkout/i })
    expect(button).not.toBeDisabled()
  })

  it('should call onCheckout when checkout button is clicked', async () => {
    const user = userEvent.setup()
    const handleCheckout = vi.fn()
    render(<CartSummary subtotal={100} onCheckout={handleCheckout} />)

    await user.click(screen.getByRole('button', { name: /proceed to checkout/i }))

    expect(handleCheckout).toHaveBeenCalledTimes(1)
  })

})
