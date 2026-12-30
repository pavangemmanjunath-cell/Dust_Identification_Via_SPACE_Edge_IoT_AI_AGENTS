import { useEffect, useState } from 'react'
import { DEMO, getReadings, sendReading, classify } from './api.js'

const PRESETS = { Dust: [5.5, .25, .6, 55], Smoke: [1.3, .04, 6, 60], 'Fog or mist': [1.8, .03, .6, 98], Mixed: [2.5, .12, 2, 80] }
const FIELDS = [['pm_ratio', 'PM10 ÷ PM2.5', 1, 8, .1], ['depol', 'Laser shape (depolarisation) signal', 0, .4, .01], ['co_ppm', 'Carbon monoxide, ppm', 0, 8, .1], ['rh', 'Relative humidity, %', 20, 100, 1]]

function Feed({ active }) {
  const [rows, setRows] = useState([]), [msg, setMsg] = useState('')
  useEffect(() => {
    if (DEMO || !active) return
    let ok = true
    const load = () => getReadings(30).then(r => { if (ok) { setRows(r); setMsg('') } }).catch(() => ok && setMsg('The backend could not be reached.'))
    load(); const t = setInterval(load, 3000)
    return () => { ok = false; clearInterval(t) }
  }, [active])
  const test = async () => {
    const pm10 = Math.round((60 + Math.random() * 60) * 10) / 10
    try { await sendReading({ device_id: 'browser-test', time: new Date().toISOString(), pm10, pm25: Math.round(pm10 / 4 * 10) / 10, co_ppm: .6, rh: 55 }); setRows(await getReadings(30)) }
    catch { setMsg('The test reading was not accepted.') }
  }
  if (DEMO) return <p className="soft">The live feed needs the backend. Run <code>start.bat</code> (Windows) or the commands in the README.</p>
  const last = rows.slice(-20), mx = Math.max(150, ...last.map(r => r.pm10))
  return <>
    <p><button className="act" onClick={test}>Send a test reading</button> <span className="soft">or run <code>python edge/edge_agent.py</code> (also started by <code>start_edge_device.bat</code>).</span></p>
    {msg && <p className="err">{msg}</p>}
    {rows.length ? <>
      <div className="spark" role="img" aria-label="PM10 of the last readings">{last.map((r, k) => <i key={k} title={`${r.device_id}: ${r.pm10} µg/m³`} style={{ height: r.pm10 / mx * 100 + '%' }} />)}</div>
      <div className="scroll"><table className="tbl"><thead><tr><th>Time (UTC)</th><th>Device</th><th>PM10 µg/m³</th><th>PM2.5 µg/m³</th><th>CO ppm</th><th>RH %</th></tr></thead>
        <tbody>{rows.slice(-10).reverse().map((r, k) => <tr key={k}><td>{r.time.slice(0, 19).replace('T', ' ')}</td><td>{r.device_id}</td><td>{r.pm10}</td><td>{r.pm25}</td><td>{r.co_ppm ?? '—'}</td><td>{r.rh ?? '—'}</td></tr>)}</tbody></table></div>
      <p className="soft">Readings are kept in server memory only (last 5,000) and are lost on restart. The endpoint has no authentication: add device keys before any real deployment.</p>
    </> : <p className="soft">No readings yet. Send a test reading or start the sample device.</p>}
  </>
}

function Classifier() {
  const [v, setV] = useState(PRESETS.Dust), [out, setOut] = useState(null), [err, setErr] = useState('')
  useEffect(() => {
    if (DEMO) return
    let ok = true
    const t = setTimeout(() => classify({ pm_ratio: v[0], depol: v[1], co_ppm: v[2], rh: v[3] }).then(r => ok && (setOut(r), setErr(''))).catch(() => ok && setErr('The classifier could not be reached.')), 150)
    return () => { ok = false; clearTimeout(t) }
  }, [v])
  return <>
    <p>{Object.keys(PRESETS).map(k => <button key={k} className="chip" onClick={() => setV(PRESETS[k])}>{k}</button>)}</p>
    <div className="sliders">{FIELDS.map(([k, label, a, b, s], j) => <label key={k}><span>{label}: <b>{v[j]}</b></span>
      <input type="range" min={a} max={b} step={s} value={v[j]} onChange={e => setV(v.map((x, q) => q === j ? +e.target.value : x))} /></label>)}</div>
    {DEMO ? <p className="soft">The classifier runs on the backend.</p> : err ? <p className="err">{err}</p> : out && <div className="verdict">
      <b className={out.label === 'dust' ? 'du' : out.label === 'smoke' ? 'sm' : out.label === 'not sure' ? '' : 'fo'}>{out.label}</b>
      <span>Scores: {Object.entries(out.score).map(([k, s]) => `${k} ${s}`).join(' · ')}. A label needs a score of at least 3 and a lead of at least 1.</span></div>}
    <p className="soft">Rule-based, tuned on synthetic signals. Public-monitor data showed that the PM ratio and CO alone barely change between smoke and dust, which is why the laser shape signal is included. That signal has not been tested with real hardware.</p>
  </>
}

export default function EdgePage({ active }) {
  return <>
    <div className="pagehead"><div><h2>Edge IoT layer</h2>
      <p>Low-cost sensors at the site and on the street report to an edge gateway, which subtracts the upwind background, labels events and switches the dust gun without waiting for the cloud.</p></div></div>
    <main>
      <section><h2>Devices in the design</h2>
        <div className="scroll"><table className="tbl"><thead><tr><th>Layer</th><th>Device</th><th>Role</th><th>Status in this repository</th></tr></thead><tbody>
          <tr><td>Site</td><td>4 boundary PM sensors (N, E, S, W)</td><td>Upwind and downwind PM10; downwind minus upwind is the site’s own dust</td><td>Simulated</td></tr>
          <tr><td>Site</td><td>Wind sensor</td><td>Tells which sensor is downwind</td><td>Simulated (inputs from real monitor statistics)</td></tr>
          <tr><td>Site</td><td>Edge gateway + fixed camera</td><td>Background subtraction, dust/smoke/fog label, dust-gun control</td><td>Simulated on the 3D scene; sample device script</td></tr>
          <tr><td>Site</td><td>Dust gun / water at the drill bit</td><td>Mist pulses above 15 µg/m³ over background</td><td>Simulated</td></tr>
          <tr><td>Street</td><td>Street-light sensors, 2 mobile sensors</td><td>Separate one site’s dust from its neighbours’</td><td>Simulated (Street agents page)</td></tr>
          <tr><td>Any</td><td>Real device via <code>POST /api/readings</code></td><td>Ingest live readings</td><td>Implemented, in-memory, no authentication</td></tr>
        </tbody></table></div>
      </section>
      <div className="two">
        <section><h2>Live device feed</h2><Feed active={active} /></section>
        <section><h2>Dust, smoke or fog? Try the edge classifier</h2><Classifier /></section>
      </div>
    </main>
  </>
}
