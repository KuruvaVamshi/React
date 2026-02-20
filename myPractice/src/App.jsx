import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Greetings from './Greetings'
import Hello from './Hello'
import Counter from './Counter'
import List from './List'
import Student from './FormTable'
import ViewProducts from './ViewProducts'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <ViewProducts/>
    </>
  )
}

export default App
