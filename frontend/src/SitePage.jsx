import { useEffect, useMemo, useRef, useState } from 'react'
import { DEMO, getSim, csvUrl } from './api.js'
import { createScene, DEVICES } from './scene.js'
import { fmt, mon, g, hr, num, COMPASS, USE_CASES, MODES, busyHour, cumulative } from './util.js'

const START = { build: 115, demolish: 34, borewell: 3 }

export function AreaMap({ locs, loc, pick, cfg }) {
  const box = useRef(), map = useRef(), marks = useRef({})
  useEffect(() => {
    if (DEMO || !locs.length) return
    let dead = false
    Promise.all([import('leaflet'), import('leaflet/dist/leaflet.css')]).then(([{ default: L }]) => {
      if (dead) return
      const m = map.current = L.map(box.current, { scrollWheelZoom: false }).setView(cfg?.local.map_center || [locs[0].lat, locs[0].lon], cfg?.local.map_zoom || 11)
      L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { maxZoom: 18, attribution: 'Imagery © Esri, Maxar, Earthstar Geographics' }).addTo(m)
      for (const l of locs) marks.current[l.id] = L.circleMarker([l.lat, l.lon], { radius: 9, color: '#fff', fillColor: '#a63f1e', fillOpacity: 1 }).addTo(m).bindTooltip(l.name).on('click', () => pick(l.id))
      if (loc) m.setView([loc.lat, loc.lon], 13)
    })
    return () => { dead = true; map.current?.remove(); map.current = null }
  }, [locs])
  useEffect(() => { if (loc) map.current?.flyTo([loc.lat, loc.lon], 15) }, [loc])
  if (!DEMO) return <div ref={box} className="map" />
  const lo = locs.map(l => l.lon), la = locs.map(l => l.lat), x0 = Math.min(...lo), x1 = Math.max(...lo), y0 = Math.min(...la), y1 = Math.max(...la)
  const x = l => 8 + (l.lon - x0) / Math.max(1e-6, x1 - x0) * 64, y = l => 8 + (y1 - l.lat) / Math.max(1e-6, y1 - y0) * 84
  return <div className="map dots" role="group" aria-label="Reference areas by position">
    {locs.map(l => <button key={l.id} className={['marathahalli', 'jayanagar', 'peenya'].includes(l.id) ? 'left' : l.id === 'btm' ? 'below' : ''} aria-pressed={l.id === loc?.id} style={{ left: x(l) + '%', top: y(l) + '%' }} onClick={() => pick(l.id)}><i />{l.name}</button>)}
  </div>
}

export function UseCaseSwitch({ mode, change }) {
  return <div className="seg" role="group" aria-label="Use case">
    {MODES.map(m => <button key={m} aria-pressed={mode === m} onClick={() => change(m)}>{USE_CASES[m].short}, {USE_CASES[m].days}</button>)}
  </div>
}

export default function SitePage({ locs, loc, setLocId, active, go, cfg }) {
  const [mode, setMode] = useState('build'), [floors, setFloors] = useState(2)
  const [sim, setSim] = useState(null), [err, setErr] = useState('')
  const [day, setDay] = useState(START.build), [hour, setHour] = useState(null)
  const [play, setPlay] = useState(false), [speed, setSpeed] = useState(4)
  const [dev, setDev] = useState(null), [seen, setSeen] = useState(0), [copied, setCopied] = useState(''), [tags, setTags] = useState(true)
  const cv = useRef(), sc = useRef(), lab = useRef({}), c1 = useRef(), c2 = useRef()

  useEffect(() => {
    if (!loc) return
    let ok = true
    getSim(mode, floors, loc).then(s => { if (ok) { setSim(s); setErr('') } }).catch(() => ok && setErr('The simulation did not load. Check that the backend server is running (start.bat).'))
    return () => { ok = false }
  }, [mode, floors, loc])
  useEffect(() => {
    try {
      sc.current = createScene(cv.current, {
        onLabels: o => { for (const k in o) { const e = lab.current[k]; if (e) { e.style.transform = `translate(-50%,-100%) translate(${o[k][0]}px,${o[k][1]}px)`; e.style.visibility = o[k][2] ? '' : 'hidden' } } },
        onVision: (a, b, f) => { c1.current?.getContext('2d').putImageData(a, 0, 0); c2.current?.getContext('2d').putImageData(b, 0, 0); setSeen(f) },
      })
    } catch { setErr('This browser could not open the 3D view. The numbers below still work.') }
    return () => sc.current?.dispose()
  }, [])
  useEffect(() => { if (!active) setPlay(false) }, [active])

  const n = sim?.days.length || 0, i = Math.min(day, Math.max(0, n - 1)), d = sim?.days[i]
  const h = hour ?? (d ? busyHour(d) : 10)
  useEffect(() => {
    if (!play || !n) return
    const t = setInterval(() => setDay(x => { if (x >= n - 1) { setPlay(false); return x } return x + 1 }), 1000 / speed)
    return () => clearInterval(t)
  }, [play, speed, n])
  useEffect(() => {
    if (!d) return
    sc.current?.update({ mode: sim.mode, floors: sim.floors, key: sim.stages[d.stage].key, p: d.p, level: d.hourly[h], mist: mode !== 'borewell' && d.mist.includes(h), wet: d.cover.includes(h), wind: d.wind, dir: d.dir, pm: d.pm, sat: d.sat })
  }, [sim, d, h])

  const sum = useMemo(() => {
    const by = {}
    for (const x of sim?.days || []) { const k = x.date.slice(0, 7), b = by[k] ||= { date: x.date, raw: 0, net: 0 }; b.raw += x.raw; b.net += x.net }
    const st = (sim?.stages || []).map((s, k) => ({ ...s, from: sim.days.findIndex(x => x.stage === k), raw: sim.days.filter(x => x.stage === k).reduce((a, x) => a + x.raw, 0) }))
    return { cum: cumulative(sim?.days || []), months: Object.values(by), st }
  }, [sim])
  const now = sum.cum[i], end = sum.cum[n - 1]
  const change = m => { if (m === mode) return; setMode(m); setSim(null); setDay(START[m]); setHour(null); setPlay(false) }
  const copy = async () => {
    const rows = ['date,stage,dust_kg,after_mist_kg,sensor_estimate_kg,water_l,rain', ...sim.days.map(x => [x.date, sim.stages[x.stage].label, x.raw, x.net, x.est, x.water, +x.rain].join())].join('\n')
    try { await navigator.clipboard.writeText(rows); setCopied('Copied. Paste into a spreadsheet.') } catch { setCopied('Copying was blocked by the browser.') }
  }
  const info = k => {
    if (!d) return ''
    if (DEVICES[k].name.startsWith('Sensor')) return `PM10 ${d.pm[k].toFixed(0)} µg/m³ over the work day, ${Math.max(0, d.pm[k] - d.bg).toFixed(0)} above the street`
    return { edge: `Edge-IoT gateway: reads 6 sensors, runs the camera check and switches the dust gun`, gun: mode === 'borewell' ? (d.mist.length ? `Parked. Water goes in at the drill bit: ${num(d.water)} litres today` : 'Parked') : d.mist.length ? `${d.mist.length} mist pulses today, ${num(d.water)} litres` : d.rain ? 'Off: rain is doing the work' : 'Off: dust stayed under the limit', light: `Street background ${d.bg.toFixed(0)} µg/m³`, wind: `${d.wind} m/s from the ${COMPASS[Math.round(d.dir / 45) % 8]}` }[k]
  }
  const top = d ? Math.max(15, ...d.hourly) * 1.1 : 1
  const past = sim ? sim.days.slice(0, i + 1).filter(x => x.sat) : [], clear = past.filter(x => x.sat === 'clear')

  return <>
    <div className="pagehead"><div><h2>Site simulation: {USE_CASES[mode].label}</h2>
      <p>One 30 × 40 ft (9.1 × 12.2 m) plot, simulated day by day with an Edge-IoT sensor ring, a dust gun and a satellite overpass schedule.</p></div>
      <UseCaseSwitch mode={mode} change={change} /></div>
    {err && <p className="err" role="alert">{err}</p>}

    <section className="stage">
      <canvas ref={cv} aria-label="3D view of the site. Drag to turn." />
      <div className={tags ? 'tags' : 'tags off'}>{Object.keys(DEVICES).map(k => <button key={k} ref={e => { lab.current[k] = e }} aria-pressed={dev === k} aria-label={DEVICES[k].name}
        onClick={() => { setDev(k); sc.current?.look(k) }}>{'NESW'.includes(k) ? k : { edge: 'Edge', gun: 'Gun', light: 'Street', wind: 'Wind' }[k]}</button>)}</div>
      {d && <div className="now"><b>{sim.stages[d.stage].label}</b><span>{fmt(d.date)}, {hr(h)}{d.rain ? ', rain' : ''}</span>{d.depth != null && <span>Depth {d.depth} m</span>}</div>}
      <div className="cam"><button onClick={() => sc.current?.zoom(.8)} aria-label="Zoom in">+</button><button onClick={() => sc.current?.zoom(1.25)} aria-label="Zoom out">−</button>
        <button onClick={() => { sc.current?.look(); setDev(null) }}>Reset</button><button aria-pressed={tags} onClick={() => setTags(!tags)}>Labels</button></div>
    </section>

    <section className="bar">
      <button className="play" onClick={() => { if (i >= n - 1) setDay(0); setPlay(!play) }}>{play ? 'Pause' : 'Play'}</button>
      <div className="track"><label htmlFor="day">Day {i + 1} of {n || '…'}</label>
        <input id="day" type="range" min="0" max={Math.max(0, n - 1)} value={i} onChange={e => { setDay(+e.target.value); setPlay(false) }} /></div>
      <label className="pick" htmlFor="speed">Speed<select id="speed" value={speed} onChange={e => setSpeed(+e.target.value)}><option value="2">2 days/s</option><option value="4">4 days/s</option><option value="12">12 days/s</option></select></label>
      <label className="pick" htmlFor="floors">Floors<select id="floors" value={floors} onChange={e => setFloors(+e.target.value)}>{[1, 2, 3].map(f => <option key={f} value={f}>{f}</option>)}</select></label>
      <label className="pick" htmlFor="area">Area<select id="area" value={loc?.id || ''} onChange={e => setLocId(e.target.value)}>{locs.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}</select></label>
    </section>
    {dev && d && <p className="dev" aria-live="polite"><b>{DEVICES[dev].name}</b> {info(dev)}</p>}

    {d && <main>
      <section className="kpi">
        <div><strong>{g(now.raw)}</strong><span>PM10 dust made so far, before control</span></div>
        <div><strong>{g(now.raw - now.net)}</strong><span>{mode === 'borewell' ? 'kept out of the air by water at the bit' : 'kept out of the air by mist'}</span></div>
        <div><strong>{num(now.water)} L</strong><span>water used to control it</span></div>
        {mode === 'borewell' ? <div><strong>{g(end.raw)}</strong><span>over the whole job, before control</span></div> : <div><strong>{g(end.raw / floors)}</strong><span>per floor over the whole job</span></div>}
      </section>

      <div className="two">
        <section><h2>Today, hour by hour</h2>
          <p>Dust above the street level, in µg/m³. Tap an hour to see it on site. {mode === 'borewell' ? 'Water runs at the bit above 15.' : 'Above 15, the gun sprays for 35 minutes. That keeps working for about 3 hours.'}</p>{mode === 'borewell' && <p className="warn">Rock dust can contain crystalline silica, which causes permanent lung disease. Never drill dry. Workers need fitted respirators, and neighbours should stay well back.</p>}
          <div className="hours">{d.hourly.map((v, k) => <button key={k} className={(d.cover.includes(k) ? 'on ' : '') + (k === h ? 'sel' : '')} aria-label={`${hr(k)}, ${v}`} onClick={() => { setHour(k); setPlay(false) }}><i style={{ height: v / top * 100 + '%' }} /></button>)}<u style={{ bottom: 15 / top * 100 + '%' }} /></div>
          <div className="axis"><span>12 am</span><span>6 am</span><span>12 pm</span><span>6 pm</span><span>11 pm</span></div>
          <p className="key"><i className="a" />Dust <i className="b" />Dust while water is working <i className="c" />Start limit</p>
        </section>
        <section><h2>What the edge camera sees</h2>
          <p>The edge device subtracts a clean picture of the site from the live one. What is left is dust or mist.</p>
          <div className="eyes"><figure><canvas ref={c1} width="160" height="110" /><figcaption>Live picture</figcaption></figure><figure><canvas ref={c2} width="160" height="110" /><figcaption>Dust map, {Math.round(seen * 100)}% of view</figcaption></figure></div>
          <p className="soft">This runs on the 3D scene, not a real camera. Real sites also have moving people, shadows and changing light.</p>
        </section>
      </div>

      <section><h2>Dust, smoke or fog?</h2>
        <p>The edge device compares four signals before it decides. It says “not sure” when they disagree. Try your own values on the <a href="#/edge">Edge IoT page</a>.</p>
        {d.events.length ? <div className="ev">{d.events.map((e, k) => <div key={k}><b className={e.label === 'dust' ? 'du' : e.label === 'smoke' ? 'sm' : e.label === 'not sure' ? '' : 'fo'}>{e.label}</b>
          <span>{hr(e.h)}, actual cause: {e.source}</span>
          <dl><dt>PM10 ÷ PM2.5</dt><dd>{e.ratio}</dd><dt>Laser shape signal</dt><dd>{e.depol}</dd><dt>CO</dt><dd>{e.co} ppm</dd><dt>Humidity</dt><dd>{e.rh}%</dd></dl></div>)}</div>
          : <p className="soft">No event on this day. Move to a working day.</p>}
      </section>

      <div className="two">
        <section><h2>{mode === 'borewell' ? 'Dust in total' : 'Dust by month'}</h2>
          <div className="rows">{sum.months.map(m => { const mx = Math.max(...sum.months.map(x => x.raw)); return <div key={m.date}><span>{mon(m.date)}</span><div className="bar2"><i style={{ width: m.raw / mx * 100 + '%' }} /><i style={{ width: m.net / mx * 100 + '%' }} /></div><b>{g(m.raw)}</b></div> })}</div>
          <p className="key"><i className="a" />Left in the air <i className="d" />Stopped by water</p>
        </section>
        <section><h2>Dust by stage</h2>
          <div className="rows st">{sum.st.map((s, k) => <button key={s.key} aria-pressed={k === d.stage} onClick={() => { setDay(Math.min(n - 1, s.from + (mode === 'borewell' ? 0 : 3))); setHour(null); setPlay(false) }}><span>{s.label}</span><div className="bar2"><i style={{ width: s.raw / Math.max(...sum.st.map(x => x.raw)) * 100 + '%' }} /></div><b>{Math.round(s.raw / end.raw * 100)}%</b></button>)}</div>
          <ul>{sim.advice.map(a => <li key={a}>{a}</li>)}</ul>
        </section>
      </div>

      <div className="two">
        <section><h2>Choose the area</h2><AreaMap locs={locs} loc={loc} pick={setLocId} cfg={cfg} /><p className="soft">The area sets the street background, taken from the nearest suitable public monitor: {loc?.station}.</p></section>
        <section><h2>Space layer on this site</h2>
          <p><b>{clear.length} clear</b> of {past.length} simulated satellite passes so far. {clear.length ? `Last clear view: ${fmt(clear.at(-1).date)}.` : ''} The satellite confirms that work is happening. It cannot measure this plot’s dust: one 10 m pixel covers most of it.</p>
          <p><button className="act ghost" onClick={() => go('space')}>Open Space Monitoring</button></p>
          <h2>Extract the data</h2>
          {DEMO ? <button className="act" onClick={copy}>Copy daily data</button> : <a className="act" href={csvUrl(mode, floors, loc?.id)}>Download daily CSV</a>}
          <p aria-live="polite">{copied}</p>
          <p className="soft">All three use cases, the street run and the area table can be extracted at once with <code>python scripts/export_datasets.py</code>.</p></section>
      </div>

      <section><h2>What is real and what is assumed</h2>
        <ul><li>Real: background PM10 and wind from 14 public monitors in the reference city (Bengaluru), 2025 to 2026, and long-term rain days.</li>
          <li>Construction dust starts from the US EPA average for homes: 0.032 US tons of PM10 per acre per month. Sites elsewhere may be dustier.</li>
          <li>Demolition dust uses 0.00042 lb per cubic foot of building, plus 30% for debris (SCAQMD CEQA Handbook, 1993).</li>
          <li>One 35-minute mist pulse is assumed to halve dust for 3 hours. A published field study (CEEW, Gurugram) saw PM2.5 fall by about 45 to 70% for 3 to 4 hours.</li>
          <li>Borewell dust assumes 0.01% of the drilled rock escapes as PM10 when dry. We found no published measurement, so treat it as a guess.</li>
          <li>Stage shares, floors effect and sensor signals are illustrative. A field pilot must replace them.</li>
          <li>The sensor estimate for the whole job is {g(end.est)}, against {g(end.raw)} actually released in the model.</li></ul>
      </section>
    </main>}
  </>
}
