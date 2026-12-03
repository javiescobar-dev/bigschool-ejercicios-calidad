## Sección para explicar decisiones técnicas

### ProductCard TODO

En ProductCard.tsx había documentado el siguiente TODO en la línea 12
```tsx
  // TODO: Extract button component to shared/components for reusability
```

Dicho TODO se refiere al siguiente fragmento de código (Líneas 24-29):
```tsx
      <button
        onClick={() => onAddToCart(product)}
        className="w-full mt-4 bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
      >
        Add to Cart
      </button>
```

Para valorar si es necesario extraer el componente para reutilizarlo se analiza si hay otros botones que sigan el mismo patrón.

Se localizan los siguientes botones en el código:
- CartSummary.tsx (Líneas 34-43):
```tsx
      <button
        disabled={subtotal === 0}
        className={`w-full py-3 px-4 rounded-xl font-semibold shadow-md ${
          subtotal === 0
            ? 'bg-gradient-to-r from-gray-300 to-gray-400 text-white cursor-not-allowed'
            : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700'
        }`}
      >
        Proceed to Checkout
      </button>
```

- CartItem.tsx (Líneas 24-29):
```tsx
        <button
          onClick={() => onRemove(item.id)}
          className="text-red-600 hover:text-red-700 text-sm font-medium"
        >
          Remove
        </button>
```

Se confirma que no siguen el mismo patrón, el botón de proceder al checkout no utiliza onclick y varia su estilo dependiendo de la variable subtotal.
El botón de eliminar items del carrito no tiene el mismo estilo, son letras rojas.
Extraer el componente para reutilizarlo en estos 3 casos no es un beneficio de deuda técnica, ya que exige reimplementar de diferente forma los botones existentes para adaptarlos a un uso común de forma innecesaria.

Por tanto se decide eliminar el TODO original ya que no requiere extraer un componente reutilizable en este caso.

#### Revisar cuando: aparezca un segundo botón con el mismo estilo que "Add to Cart", o el equipo de diseño defina un sistema de botones común.