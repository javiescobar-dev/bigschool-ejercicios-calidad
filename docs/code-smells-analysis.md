## CartItem.tsx

#### Bad Smell 01:
- Ubicación: Línea 11
```tsx
  const validateQuantity = (qty: number) => {
    if (qty < 1) return 'Quantity must be at least 1'
    if (qty > 99) return 'Quantity cannot exceed 99'
    return ''
  }
```
- Esta utilizando magic numbers para comprobar si es menor que 1 y mayor a 99.
- Se podría aplicar DRY para evitar duplicar comprobaciones, evitando 2 if que comprueban lo mismo, creando un customhook que gestione el valor comprobado y el mensaje de error especifico.
- validateQuantity no se está utilizando en ningún punto del código, dead code.

#### Bad Smell 02:
- Ubicación: Línea 18
```tsx
  const itemPrice = `$${item.price.toFixed(2)}`
```
- Esta usando formateo de precio que podría utilizarse en un metodo aparte ya existente (formatPrice) para reutilizarlo.
- itemPrice no se está utilizando en ningún punto del código, dead code.


## CartSummary.tsx
#### Bad Smell 03:
- Ubicación: Línea 9
```tsx
  let discount = 0
  if (subtotal >= 100) {
    discount = subtotal * 0.15  // 15% discount for orders $100+
  }
  const total = subtotal - discount
```
- Está utilizando magic numbers y necesita aclarar con un comentario para que son, si no tuviese magic number no necesitaria el comentario adicional.
- Se podría encapsular la logica que calcula el subtotal con descuento en un metodo aparte para reutilizarlo.

#### Bad Smell 04:
- Ubicación: Línea 44
```tsx
      <p className="text-xs text-gray-400 text-center mt-3">
        💳 Secure checkout • 🚚 Free shipping over $100
      </p>
```
- Magic numver $100, se debería crear una constate threshold y utilizarla para evitar cambiar a mano el texto mostrado

## ProductCard.tsx
#### Bad Smell 05:
- Ubicación: Línea 11
```tsx
  const formattedPrice = `$${product.price.toFixed(2)}`
```
- Esta usando formateo de precio que podría utilizarse en un metodo aparte ya existente (formatPrice) para reutilizarlo.

#### Bad Smell 06:
- Ubicación: Línea 14
```tsx
  // This logic exists but is not used (simulating potential future feature)
  const calculateBulkDiscount = (qty: number) => {
    if (qty >= 5) {
      return product.price * qty * 0.1  // 10% discount for 5+ items
    }
    return 0
  }
```
- Está utilizando magic numbers y necesita aclarar con un comentario para que son, si no tuviese magic number no necesitaria el comentario adicional.
- calculateBulkDiscount no se está utilizando en ningún punto del código, dead code, aunque indique en el comentario que no está en uso, mejor quitarla, git ya la guarda en el historial
