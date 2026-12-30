import { useEffect, useState } from 'react'
import { DEMO, getScenes, getSeries, getSchedule, getSatStatus, setDataSource } from './api.js'
import { AreaMap } from './SitePage.jsx'
import { fmt, num } from './util.js'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function SourceSwitch({ cfg, setCfg, want }) {
  const [busy, setBusy] = useState(false), [err, setErr] = useState('')
  if (DEMO || !cfg) return null
  const on = cfg.data_source === want
  const pick = async () => { setBusy(true); try { setCfg(await setDataSource(want)); setErr('') } catch { setErr('The data source could not be changed.') } setBusy(false) }
  return <p className="source">{on ? <span className="pill on">Active data source</span>
    : <button className="act" onClick={pick} disabled={busy}>{want === 'space' ? 'Connect to space (allow satellite calls)' : 'Use local configuration (offline)'}</button>}
    {err && <span className="err">{err}</span>}</p>
}

function LocalTab({ cfg, setCfg }) {
  const [sched, setSched] = useState(null)
  useEffect(() => { if (!DEMO) getSchedule().then(setSched).catch(() => {}) }, [])
  if (DEMO) return <p className="soft">The static demo always runs on local data: the simulation files bundled with it.</p>
  if (!cfg) return <p className="soft">Loading the configuration… (the backend must be running)</p>
  const L = cfg.local, mx = Math.max(1, ...(sched || []).map(m => m.passes))
  return <>
    <SourceSwitch cfg={cfg} setCfg={setCfg} want="local" />
    <p>In local mode nothing leaves this computer. Ground data comes from the tables below, and satellite passes are simulated from a 5-day revisit and a monthly chance of cloud. Results are fully repeatable offline.</p>
    <div className="two">
      <section><h3>Active configuration</h3>
        <dl className="facts wide"><dt>Configuration file</dt><dd>configs/{cfg.config_file}</dd><dt>City</dt><dd>{L.city}</dd><dt>Role</dt><dd>{L.role || '—'}</dd>
          <dt>Data folder</dt><dd>{L.data_dir}</dd><dt>Background monitors</dt><dd>{L.stations}</dd><dt>Areas</dt><dd>{L.locations}</dd></dl>
        <h3>Local tables</h3>
        <div className="scroll"><table className="tbl"><thead><tr><th>File</th><th>Rows</th></tr></thead><tbody>
          {L.files.map(f => <tr key={f.name}><td>{f.name}</td><td>{num(f.rows)}</td></tr>)}</tbody></table></div>
        <p className="soft">To use another city, point <code>DUSTORBIT_DATA_DIR</code> at a folder with the same table layout. See <code>docs/ADAPT_TO_YOUR_CITY.md</code>.</p></section>
      <section><h3>Simulated overpass schedule</h3>
        {sched ? <><div className="rows">{sched.map(m => <div key={m.month}><span>{MONTHS[m.month - 1]}</span>
          <div className="bar2"><i style={{ width: m.passes / mx * 100 + '%', background: 'var(--line)' }} /><i style={{ width: m.expected_clear / mx * 100 + '%', background: 'var(--mist)' }} /></div>
          <b>{m.expected_clear}</b></div>)}</div>
          <p className="key"><i style={{ background: 'var(--line)' }} />Passes <i className="b" />Expected clear passes. Cloud chances are assumptions for the reference city, highest in its wet season.</p></> : <p className="soft">Loading…</p>}
        <h3>City background PM10 by month (median of monitors)</h3>
        <p className="soft">{L.city_pm10_month.map((v, k) => `${MONTHS[k]} ${v}`).join(' · ')} µg/m³</p></section>
    </div>
  </>
}

function SpaceTab({ cfg, setCfg, locs, loc, setLocId }) {
  const live = cfg?.data_source === 'space'
  const [st, setSt] = useState(null), [s, set] = useState({ list: [], msg: '' }), [ser, setSer] = useState(null)
  useEffect(() => {
    if (DEMO || !loc || !live) return
    let ok = true; setSer(null); set({ list: [], msg: 'Looking for recent Sentinel-2 images…' })
    getScenes(loc.lat, loc.lon).then(l => ok && set({ list: l, msg: l.length ? '' : `No image with under ${cfg.space.max_cloud}% cloud in the last ${cfg.space.lookback_days} days.` }))
      .catch(() => ok && set({ list: [], msg: 'The satellite catalogue could not be reached. The server needs internet access for this layer.' }))
    return () => { ok = false }
  }, [loc, live])
  const test = async () => { setSt({ msg: 'Testing the connection…' }); try { const r = await getSatStatus(); setSt({ ok: true, msg: `Connected to ${r.provider}. ${r.scenes_found} recent scenes found in ${num(r.latency_ms)} ms.` }) } catch { setSt({ ok: false, msg: 'The catalogue did not answer. Check the server’s internet access.' }) } }
  const check = async () => {
    setSer({ message: 'Reading the satellite bands (this can take a minute)…', points: [] })
    try { setSer(await getSeries(loc.lat, loc.lon)) } catch { setSer({ message: 'The satellite service could not be reached.', points: [] }) }
  }
  if (DEMO) return <p className="soft">The static demo cannot call outside services. Run the full app (start.bat) to connect to space.</p>
  return <>
    <SourceSwitch cfg={cfg} setCfg={setCfg} want="space" />
    {cfg && <p>Provider: {cfg.space.provider}. Collection <code>{cfg.space.collection}</code>, cloud below {cfg.space.max_cloud}%, last {cfg.space.lookback_days} days. No key is needed.</p>}
    {!live ? <p className="soft">The server is in local mode, so it makes no satellite calls. Connect to space above to use live imagery.</p> : <>
      <p><button className="act ghost" onClick={test}>Test connection</button> {st && <span className={st.ok === false ? 'err' : 'soft'} aria-live="polite">{st.msg}</span>}</p>
      <div className="two">
        <section><h3>Choose an area</h3><AreaMap locs={locs} loc={loc} pick={setLocId} cfg={cfg} />
          <label className="pick" htmlFor="sarea">Area<select id="sarea" value={loc?.id || ''} onChange={e => setLocId(e.target.value)}>{locs.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}</select></label></section>
        <section><h3>Recent scenes{loc ? ` near ${loc.name}` : ''}</h3>
          {s.msg && <p className="soft">{s.msg}</p>}
          <div className="scenes">{s.list.map(x => <figure key={x.id}>{x.thumbnail && <img src={x.thumbnail} alt={'Sentinel-2 scene ' + x.date} loading="lazy" />}<figcaption>{fmt(x.date)}, cloud {x.cloud}%</figcaption></figure>)}</div>
          <button className="act" onClick={check} disabled={!loc}>Compute bare-soil series here</button>
          {ser && <p aria-live="polite">{ser.message} {ser.points.map(p => `${fmt(p.date)}: ${p.bare_soil}`).join(', ')}{ser.hidden ? ` (${ser.hidden} scenes hidden by cloud)` : ''}</p>}
          <p className="soft">Live calls have not yet been validated against sites with known start dates.</p></section>
      </div></>}
  </>
}

export default function SpacePage({ locs, loc, setLocId, cfg, setCfg }) {
  const [tab, setTab] = useState('local')
  useEffect(() => { if (cfg) setTab(cfg.data_source) }, [!!cfg])
  return <>
    <div className="pagehead"><div><h2>Space monitoring: Satellite-as-a-Service</h2>
      <p>The space layer uses free Sentinel-2 imagery to notice new ground work around a site through a bare-soil index. It confirms activity; it does not measure dust from a single house. Choose where the data comes from: a local configuration that works offline, or a live connection to space.</p></div>
      {cfg && <span className={'pill ' + (cfg.data_source === 'space' ? 'on' : '')}>Data source: {cfg.data_source === 'space' ? 'Space (live)' : 'Local (offline)'}</span>}</div>
    <div className="tabs" role="tablist" aria-label="Data source">
      {[['local', 'Local configuration'], ['space', 'Space connection']].map(([k, l]) => <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}>{l}</button>)}
    </div>
    <main>
      <section role="tabpanel">{tab === 'local' ? <LocalTab cfg={cfg} setCfg={setCfg} /> : <SpaceTab cfg={cfg} setCfg={setCfg} locs={locs} loc={loc} setLocId={setLocId} />}</section>
      <section><h2>How the space layer works</h2>
        <ol className="flow">
          <li><b>Find scenes</b> Search the public STAC catalogue for Sentinel-2 L2A images over the site with acceptable cloud cover.</li>
          <li><b>Read a small window</b> About 60 × 60 m around the site, from the blue, red, near-infrared and short-wave infrared bands.</li>
          <li><b>Mask clouds</b> Keep only pixels the scene classification marks as vegetation, soil, water or unclassified.</li>
          <li><b>Bare-soil index</b> BSI = ((SWIR + red) − (NIR + blue)) / ((SWIR + red) + (NIR + blue)). Higher means more exposed soil.</li>
          <li><b>Alert the agents</b> A clear rise in BSI suggests newly opened ground; in the street simulation, a clear pass updates each site’s known work stage.</li>
        </ol>
      </section>
      <section><h2>Satellite-as-a-Service: the proposed extension</h2>
        <p>The aim is to grow this layer into a shared service that cities, researchers and health programmes anywhere could subscribe to, especially in fast-growing cities where ground monitors are few. This part is a <b>proposal, not a working product</b>.</p>
        <div className="scroll"><table className="tbl"><thead><tr><th>Capability</th><th>Status</th></tr></thead><tbody>
          <tr><td>Local (offline) and space (live) data sources with a runtime switch</td><td>Implemented</td></tr>
          <tr><td>Scene search and bare-soil time series for one point</td><td>Implemented; live calls not yet validated</td></tr>
          <tr><td>Simulated 5-day overpass schedule with cloud chance by month</td><td>Implemented (simulation)</td></tr>
          <tr><td>City-wide detection of newly opened construction ground</td><td>Proposed</td></tr>
          <tr><td>Linking active sites to ground sensors and to exposure of nearby homes, schools and clinics</td><td>Proposed</td></tr>
          <tr><td>Dust-exposure layers to support research on dust allergy and respiratory wellbeing</td><td>Proposed; needs health-research partners and ethics review</td></tr>
          <tr><td>Higher-resolution or commercial imagery, aerosol products</td><td>Proposed; licensing to be checked</td></tr>
        </tbody></table></div>
        <p className="soft">Imagery: Copernicus Sentinel-2 data via Earth Search. Basemap: Esri World Imagery; check Esri’s terms before commercial use.</p>
      </section>
    </main>
  </>
}
