import { test, expect } from '@playwright/test'

test.describe('Shopping Cart', () => {
  test('should add a product to the cart', async ({ page }) => {
    // Arrange
    await page.goto('/')
    await expect(page.getByRole('heading', { name: /available products/i })).toBeVisible()

    // Act
    await page.getByRole('button', { name: /add to cart/i }).first().click()

    // Assert
    const cart = page.getByRole('region', { name: /shopping cart/i })
    await expect(cart.getByText('Laptop')).toBeVisible()
  })
})
