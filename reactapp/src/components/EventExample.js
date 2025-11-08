import React, { useState } from 'react'
function EventExample() {
  const [count, setCount] = useState(0)
  const handleClick = () => setCount(count + 1)
  const handleReset = () => setCount(0)
  return (
    <div>
      <h3>Event Example</h3>
      <p>Count: {count}</p>
      <button onClick={handleClick}>Increment</button>
      <button onClick={handleReset}>Reset</button>
    </div>
  )
}
export default EventExample
