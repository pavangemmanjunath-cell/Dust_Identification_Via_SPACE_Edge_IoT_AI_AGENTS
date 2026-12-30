import { useEffect, useState } from 'react'
import { DEMO, getLocations, getConfig } from './api.js'
import { NAME, FULL_NAME, VERSION } from './util.js'
import SitePage from './SitePage.jsx'
import ComparePage from './ComparePage.jsx'
import EdgePage from './EdgePage.jsx'
import SpacePage from './SpacePage.jsx'
import { StreetPage, ResultsPage } from './Research.jsx'
import AboutPage from './AboutPage.jsx'

const PAGES = [
  ['site', 'Site simulation'], ['compare', 'Three-scenario view'], ['edge', 'Edge IoT'], ['street', 'Street agents & quantum'],
  ['space', 'Space monitoring'], ['results', 'Research results'], ['about', 'About & disclaimer'],
]
const route = () => { const r = location.hash.replace(/^#\/?/, ''); return PAGES.some(p => p[0] === r) ? r : 'site' }

export default function App() {
  const [page, setPage] = useState(route), [seen, setSeen] = useState(() => new Set([route()]))
  const [locs, setLocs] = useState([]), [locId, setLocId] = useState(null), [err, setErr] = useState(''), [cfg, setCfg] = useState(null)
  useEffect(() => {
    const f = () => { const r = route(); setPage(r); setSeen(s => new Set(s).add(r)); window.scrollTo(0, 0) }
    addEventListener('hashchange', f); return () => removeEventListener('hashchange', f)
  }, [])
  useEffect(() => {
    getLocations().then(l => { setLocs(l); setLocId(id => id || l[0]?.id) }).catch(() => setErr('The site data did not load. Start the backend (start.bat) and reload the page.'))
    if (!DEMO) getConfig().then(setCfg).catch(() => {})
  }, [])
  useEffect(() => { document.title = `${NAME}: ${PAGES.find(p => p[0] === page)[1]}` }, [page])
  const go = p => { location.hash = '#/' + p }
  const loc = locs.find(l => l.id === locId)
  const shared = { locs, loc, setLocId, go, cfg, setCfg }
  const view = {
    site: a => <SitePage {...shared} active={a} />, compare: a => <ComparePage {...shared} active={a} />, edge: a => <EdgePage active={a} />,
    street: () => <StreetPage />, space: a => <SpacePage {...shared} active={a} />, results: () => <ResultsPage />, about: () => <AboutPage />,
  }
  return <>
    <header className="top">
      <div className="brand"><a href="#/site"><b>{NAME}</b></a><span>{FULL_NAME}</span></div>
      <p className="badge" title="See About & disclaimer">AI-generated · Work in progress · Simulation, not measurement</p>
      <nav aria-label="Pages">{PAGES.map(([k, label]) => <a key={k} href={'#/' + k} aria-current={page === k ? 'page' : undefined}>{label}</a>)}</nav>
    </header>
    {err && <p className="err" role="alert">{err}</p>}
    {PAGES.map(([k]) => seen.has(k) && <div key={k} hidden={page !== k} className="page">{view[k](page === k)}</div>)}
    <footer className="foot"><p><b>AI-generated research prototype, ongoing work.</b> Site dust, sensor signals and agent decisions come from a simulation. They are not measurements and may be wrong. Do not use them for health, allergy, safety, legal or regulatory decisions. Provided “as is” without warranty; the author accepts no responsibility for errors or misuse. <a href="#/about">Full disclaimer</a>.</p>
      <p>© 2026 Pavan Manjunath · {NAME} v{VERSION} · Code Apache-2.0 · Text CC BY 4.0 · Derived air data ODbL 1.0 · Contributors welcome.</p></footer>
  </>
}
