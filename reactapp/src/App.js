import React from 'react'
import './App.css'
import './styles/custom.css'
import Greeting from './components/Greeting'
import FormExample from './components/FormExample'
import EventExample from './components/EventExample'
import ConditionalFormatting from './components/ConditionalFormatting'
import TableExample from './components/TableExample'
function App() {
  return (
    <div className="App">
      <h1>React JS Examples</h1>
      <Greeting name="Student" />
      <FormExample />
      <EventExample />
      <ConditionalFormatting />
      <TableExample />
    </div>
  )
}
export default App
