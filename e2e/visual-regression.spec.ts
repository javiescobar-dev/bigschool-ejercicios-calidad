import { test, expect } from '@playwright/test'

test.describe('Visual Regression', () => {
  test('cart with one item', async ({ page }) => {
    // Arrange
    await page.goto('/')

    // Act
    await page.getByRole('button', { name: /add to cart/i }).first().click()

    // Sincronización: espera a que el carrito muestre el producto
    const cart = page.getByRole('region', { name: /shopping cart/i })
    await expect(cart.getByText('Laptop')).toBeVisible()

    // Assert
    await expect(page).toHaveScreenshot('cart-with-item.png', { maxDiffPixels: 100 })
  })
})
