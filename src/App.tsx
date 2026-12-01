import { useState } from 'react'
import './App.css'
import Second from './components/Parts/Second'
import Third from './components/Parts/Third'
import Fourth from './components/Parts/Fourth'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className='Content'>
    <Second />
    <Third />
    <Fourth />
    </div>
    </>
  )
}

export default App
