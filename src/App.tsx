import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import First from './components/Parts/First'
import Second from './components/Parts/Second'
import Third from './components/Parts/Third'
import Fourth from './components/Parts/Fourth'
import Fifth_part from './components/Fifth_Part/Fifth_part'
import Seventh_Real from './components/Parts/Seventh_real'
import SixthPart from './components/Sixth_Part/SixthPart'
import Antigone from './components/Antigone/Antigone'
import Regeni from './components/Regeni/Regeni'
function App() {
  return (
    <>
    <BrowserRouter>
      <nav>
        <Link to="/">First</Link> |{' '}
        <Link to="/second">Second</Link> |{' '}
        <Link to="/third">Third</Link> |{' '}
        <Link to="/fourth">Fourth</Link> |{' '}
        <Link to="/fifth">Fifth</Link> |{' '}
        <Link to="/seventh">Seventh</Link>|{' '}
        <Link to="/sixth">sixth</Link>|{' '}
        <Link to="/eight">Antigone</Link>|{' '}
        <Link to="/nine">Regeni</Link> | {' '}
      </nav>

      <div className='Content'>
        <Routes>
          <Route path="/" element={<First />} />
          <Route path="/second" element={<Second />} />
          <Route path="/third" element={<Third />} />
          <Route path="/fourth" element={<Fourth />} />
          <Route path="/fifth" element={<Fifth_part />} />
          <Route path="/sixth" element={<SixthPart />} />
          <Route path="/seventh" element={<Seventh_Real />} />
          <Route path='/eight' element={<Antigone />} />
          <Route path='/nine' element={<Regeni />} />
        </Routes>
      </div>
    </BrowserRouter>
    
    <div className='SiteFooter'>
      <ul>
        <li>
      <p>CREDITI</p>
      <ul>
        <li>Sito Realizzato da: <b>Riccardo Maria D'Ippolito</b></li>
        <li>Testi implementati da: <b>Leonardo Nicosia</b></li>
      </ul>
      </li>
      <li>
      <p>USATI</p>
      <ul>
      <li><a href="https://react-leaflet.js.org/" target="_blank" rel="noopener noreferrer">react-leaflet</a></li>
      <li><a href="https://reactjs.org/" target="_blank" rel="noopener noreferrer">react</a></li>
      <li><a href="https://reactrouter.com/" target="_blank" rel="noopener noreferrer">react-router-dom</a></li>
      </ul>
    </li>
    </ul>
    </div>
    </>
  )
}

export default App
