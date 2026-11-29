import { useState } from 'react'

export function PriceCalculator() {
  const [quantity, setQuantity] = useState('')
  const [unitPrice, setUnitPrice] = useState('')

  const total = parseFloat(quantity) * parseFloat(unitPrice) || 0

  return (
    <form>
      <label htmlFor="quantity">Quantity:</label>
      <input
        id="quantity"
        type="number"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      />
      <label htmlFor="unitPrice">Unit Price:</label>
      <input
        id="unitPrice"
        type="number"
        value={unitPrice}
        onChange={(e) => setUnitPrice(e.target.value)}
      />
      <p>Total: ${total.toFixed(2)}</p>
    </form>
  )
}
