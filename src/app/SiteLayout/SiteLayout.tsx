import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom'
import { siteRoutes } from '@/app/SiteLayout/siteRoutes'
import PageHero from '@/app/SiteLayout/PageHero'
import '@/app/SiteLayout/SiteLayout.css'

function SiteLayout() {
  return (
    <BrowserRouter>
      <div className="site-shell">
        <header className="site-header">
          <nav className="site-navigation" aria-label="Navigazione principale">
            {siteRoutes.map(({ path, label }) => (
              <NavLink
                key={path}
                to={path}
                end={path === '/'}
                className={({ isActive }) =>
                  `site-navigation__link${isActive ? ' is-active' : ''}`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </header>

        <main className="site-content">
          <Routes>
            {siteRoutes.map(({ path, element, hero }) => (
              <Route
                key={path}
                path={path}
                element={
                  <>
                    {hero && <PageHero {...hero} />}
                    {element}
                  </>
                }
              />
            ))}
          </Routes>
        </main>

        <footer className="site-footer">
          <div className="site-footer__inner">
            <section className="site-footer__group">
              <p className="site-footer__heading">CREDITI</p>
              <ul>
                <li>Sito Realizzato da: <b>Riccardo Maria D'Ippolito</b></li>
                <li>Testi implementati da: <b>Leonardo Nicosia</b></li>
              </ul>
            </section>
            <section className="site-footer__group">
              <p className="site-footer__heading">USATI</p>
              <ul>
                <li><a href="https://react-leaflet.js.org/" target="_blank" rel="noopener noreferrer">react-leaflet</a></li>
                <li><a href="https://reactjs.org/" target="_blank" rel="noopener noreferrer">react</a></li>
                <li><a href="https://reactrouter.com/" target="_blank" rel="noopener noreferrer">react-router-dom</a></li>
              </ul>
            </section>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default SiteLayout
