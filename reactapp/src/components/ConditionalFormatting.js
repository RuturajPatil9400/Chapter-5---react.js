import React, { useState } from 'react'
function ConditionalFormatting() {
  const [score, setScore] = useState('')
  return (
    <div>
      <h3>Conditional Formatting</h3>
      <input type="number" placeholder="Enter Score" value={score} onChange={e => setScore(e.target.value)} />
      <p className={score >= 50 ? 'highlight' : ''}>
        {score ? (score >= 50 ? 'Passed' : 'Failed') : 'Enter a score'}
      </p>
    </div>
  )
}
export default ConditionalFormatting
