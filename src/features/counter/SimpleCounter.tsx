import { useState } from 'react'

export function SimpleCounter() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <p data-testid="count-display">Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  )
}
