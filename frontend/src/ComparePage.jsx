import { useEffect, useMemo, useRef, useState } from 'react'
import { DEMO, getSim, csvUrl } from './api.js'
import { createScene } from './scene.js'
import { fmt, g, hr, num, pc, USE_CASES, MODES, busyHour, cumulative } from './util.js'

// One 3D view per use case, all driven by one timeline expressed as share of each job completed.
function Panel({ mode, sim, p, onPick }) {
  const cv = useRef(), sc = useRef(), [bad, setBad] = useState(false)
  useEffect(() => {
    try { sc.current = createScene(cv.current) } catch { setBad(true) }
    return () => sc.current?.dispose()
  }, [])
  const cum = useMemo(() => sim ? cumulative(sim.days) : [], [sim])
  const n = sim?.days.length || 0, i = Math.round(p * Math.max(0, n - 1)), d = sim?.days[i]
  const h = d ? busyHour(d) : 10
  useEffect(() => {
    if (!d) return
    sc.current?.update({ mode, floors: sim.floors, key: sim.stages[d.stage].key, p: d.p, level: d.hourly[h], mist: mode !== 'borewell' && d.mist.includes(h), wet: d.cover.includes(h), wind: d.wind, dir: d.dir, pm: d.pm, sat: d.sat })
  }, [sim, d, h])
  const u = USE_CASES[mode], now = cum[i]
  return <article className="panel" style={{ '--accent': u.color }}>
    <header><h3>{u.label}</h3><span>{u.days}</span></header>
    <div className="mini"><canvas ref={cv} aria-label={`3D view: ${u.label}`} />
      {bad && <p className="soft">3D view unavailable in this browser.</p>}
      {d && <div className="now"><b>{sim.stages[d.stage].label}</b><span>Day {i + 1} of {n} · {fmt(d.date)}, {hr(h)}</span>{d.depth != null && <span>Depth {d.depth} m</span>}</div>}</div>
    {sim && <div className="stagebar" role="group" aria-label={`${u.label} stages`}>{sim.stages.map((s, k) => {
      const a = sim.days.findIndex(x => x.stage === k), b = n - [...sim.days].reverse().findIndex(x => x.stage === k)
      return <button key={s.key} title={s.label} aria-label={s.label} aria-pressed={d?.stage === k} style={{ flexGrow: Math.max(1, b - a) }} onClick={() => onPick((a + .5) / Math.max(1, n - 1))} />
    })}</div>}
    {now && <dl className="facts">
      <dt>PM10 made so far</dt><dd>{g(now.raw)}</dd>
      <dt>Stopped by water</dt><dd>{g(now.raw - now.net)}</dd>
      <dt>Water used</dt><dd>{num(now.water)} L</dd>
      <dt>Today’s peak above street</dt><dd>{Math.max(...d.hourly).toFixed(0)} µg/m³</dd>
      <dt>Wind</dt><dd>{d.wind} m/s{d.rain ? ', rain' : ''}</dd>
    </dl>}
  </article>
}

function Chart({ sims, p }) {
  const W = 760, H = 260, L = 56, B = 34, T = 12, R = 16
  const ready = MODES.filter(m => sims[m])
  if (!ready.length) return null
  const max = Math.max(...ready.map(m => sims[m].totals.raw_kg)) * 1.05
  const X = f => L + f * (W - L - R), Y = v => H - B - v / max * (H - B - T)
  const line = (m, key) => { const c = cumulative(sims[m].days), n = c.length; return c.map((v, k) => `${k ? 'L' : 'M'}${X(k / Math.max(1, n - 1)).toFixed(1)} ${Y(v[key]).toFixed(1)}`).join('') }
  const ticks = [0, .25, .5, .75, 1].map(f => f * max)
  return <div className="scroll"><svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Cumulative PM10 made by each use case against share of job completed">
    {ticks.map(v => <g key={v}><line x1={L} x2={W - R} y1={Y(v)} y2={Y(v)} stroke="var(--line)" /><text x={L - 8} y={Y(v) + 4} textAnchor="end" className="t3">{v.toFixed(1)}</text></g>)}
    {[0, .25, .5, .75, 1].map(f => <text key={f} x={X(f)} y={H - 12} textAnchor="middle" className="t3">{pc(f)}</text>)}
    <text x={12} y={T + 4} className="t3">kg</text>
    {ready.map(m => <g key={m}><path d={line(m, 'raw')} fill="none" stroke={USE_CASES[m].hex} strokeWidth="2.5" /><path d={line(m, 'net')} fill="none" stroke={USE_CASES[m].hex} strokeWidth="1.5" strokeDasharray="5 4" /></g>)}
    <line x1={X(p)} x2={X(p)} y1={T} y2={H - B} stroke="var(--ink)" strokeWidth="1.5" />
  </svg></div>
}

export default function ComparePage({ locs, loc, setLocId, active }) {
  const [floors, setFloors] = useState(2), [sims, setSims] = useState({}), [err, setErr] = useState('')
  const [p, setP] = useState(.3), [play, setPlay] = useState(false)
  useEffect(() => {
    if (!loc) return
    let ok = true
    Promise.all(MODES.map(m => getSim(m, floors, loc))).then(r => { if (ok) { setSims(Object.fromEntries(MODES.map((m, k) => [m, r[k]]))); setErr('') } })
      .catch(() => ok && setErr('The simulations did not load. Check that the backend server is running (start.bat).'))
    return () => { ok = false }
  }, [floors, loc])
  useEffect(() => { if (!active) setPlay(false) }, [active])
  useEffect(() => {
    if (!play) return
    const t = setInterval(() => setP(x => { if (x >= 1) { setPlay(false); return 1 } return Math.min(1, x + .004) }), 80)
    return () => clearInterval(t)
  }, [play])

  return <>
    <div className="pagehead"><div><h2>Three-scenario view</h2>
      <p>Building construction, building demolition and a truck-mounted borewell rig on identical 30 × 40 ft plots, side by side in one view. One timeline drives all three as a share of each job completed, so a 1-year build, a 3-month demolition and a 10-day drilling job can be compared stage for stage.</p></div></div>
    {err && <p className="err" role="alert">{err}</p>}
    <section className="bar">
      <button className="play" onClick={() => { if (p >= 1) setP(0); setPlay(!play) }}>{play ? 'Pause' : 'Play'}</button>
      <div className="track"><label htmlFor="prog">Job progress {pc(p)}</label>
        <input id="prog" type="range" min="0" max="1000" value={Math.round(p * 1000)} onChange={e => { setP(+e.target.value / 1000); setPlay(false) }} /></div>
      <label className="pick" htmlFor="cfloors">Floors<select id="cfloors" value={floors} onChange={e => setFloors(+e.target.value)}>{[1, 2, 3].map(f => <option key={f} value={f}>{f}</option>)}</select></label>
      <label className="pick" htmlFor="carea">Area<select id="carea" value={loc?.id || ''} onChange={e => setLocId(e.target.value)}>{locs.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}</select></label>
    </section>
    <div className="panels">{MODES.map(m => <Panel key={m} mode={m} sim={sims[m]} p={p} onPick={f => { setP(f); setPlay(false) }} />)}</div>
    <main>
      <section><h2>Cumulative PM10 made, by share of job completed</h2>
        <p>Solid lines: dust made before control. Dashed lines: dust left in the air after mist or water at the drill bit. The vertical line is the current position of the timeline.</p>
        <Chart sims={sims} p={p} />
        <p className="key">{MODES.map(m => <span key={m}><i style={{ background: USE_CASES[m].hex }} />{USE_CASES[m].label} </span>)}</p>
      </section>
      <section><h2>Whole-job comparison</h2>
        <div className="scroll"><table className="tbl"><thead><tr><th>Use case</th><th>Duration</th><th>PM10 made</th><th>Left after control</th><th>Stopped</th><th>Water</th><th>Stopped per 1,000 L</th><th>Mean per day</th><th>Data</th></tr></thead>
          <tbody>{MODES.filter(m => sims[m]).map(m => { const s = sims[m], t = s.totals; return <tr key={m}>
            <td><i className="dot" style={{ background: USE_CASES[m].hex }} />{USE_CASES[m].label}</td><td>{s.days.length} days</td><td>{g(t.raw_kg)}</td><td>{g(t.net_kg)}</td>
            <td>{pc(t.stopped_kg / t.raw_kg)}</td><td>{num(t.water_l)} L</td><td>{t.g_per_1000l} g</td><td>{g(t.raw_kg / s.days.length)}</td>
            <td>{DEMO ? '—' : <a href={csvUrl(m, floors, loc?.id)}>CSV</a>}</td></tr> })}</tbody></table></div>
        <p className="soft">Simulated with published emission factors and stated assumptions; see the Site simulation page for the list. The borewell figure rests on an assumed release share: if the true value is 10 times lower or higher, its dust is roughly 10 times lower or higher too. Short jobs are more intense per day even when the total is smaller.</p>
      </section>
    </main>
  </>
}
