import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="container">
      <h1>Counter App</h1>
      <h3>Use the buttons to increment/decrement the number!</h3>
      <div className="main">
        {/*Empty argument - no argument is needed to call the setter function on count*/}
        <button style={{backgroundColor: "red"}} onClick={() => (setCount(count - 1))}>-</button> 
        <p>{count}</p>
        <button style={{backgroundColor: "blue"}} onClick={() => (setCount(count + 1))}>+</button>
      </div>
    </div>
  )
}

export default App
