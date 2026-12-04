import { useState } from 'react'
import './App.css'
import Second from './components/Parts/Second'
import Third from './components/Parts/Third'
import Fourth from './components/Parts/Fourth'
import First from './components/Parts/First'
import Seventh_Real from './components/Parts/Seventh_real'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className='Content'>
    <First />
    <Second />
    <Third />
    <Fourth />
    <Seventh_Real />
    </div>
    </>
  )
}

export default App
