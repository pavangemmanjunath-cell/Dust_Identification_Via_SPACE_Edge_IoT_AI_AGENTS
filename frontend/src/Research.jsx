import { useEffect, useState } from 'react'
import { DEMO, getStreet, streetCsvUrl } from './api.js'
import { g, num, pc } from './util.js'
import res from '../../research/results.json'

const names = (S, v) => v.map(i => S[i].name.slice(-1)).join(' + ')
const ci = v => `${pc(v[0])} (${pc(v[1])} to ${pc(v[2])})`
const ci1 = v => `${(v[0] * 100).toFixed(1)}% (${(v[1] * 100).toFixed(1)} to ${(v[2] * 100).toFixed(1)})`

function Street() {
  const [r, set] = useState(null), [day, setDay] = useState(20), [err, setErr] = useState('')
  useEffect(() => { getStreet().then(set).catch(() => setErr('The street simulation did not load. Check that the backend server is running.')) }, [])
  if (!r) return <section><p>{err || 'The agents are working through 30 days (the quantum circuit is simulated on this computer, so this takes a few seconds)…'}</p></section>
  const d = r.days[day], mx = Math.max(...d.true, ...d.est), q = d.quantum
  const X = v => 400 + v * 5, Y = v => 128 - v * 5
  return <section>
    <div className="track"><label htmlFor="sday">Street day {day + 1} of {r.days.length}</label><input id="sday" type="range" min="0" max={r.days.length - 1} value={day} onChange={e => setDay(+e.target.value)} /></div>
    <div className="scroll"><svg viewBox="0 0 800 256" className="street" role="img" aria-label={`Street plan. ${r.sites[d.top].name} is the agents' top source.`}>
      <rect width="800" height="256" fill="var(--band)" /><rect y="100" width="800" height="56" fill="#5b5a58" /><path d="M0 128H800" stroke="#fff" strokeDasharray="18 16" strokeWidth="2" />
      {r.sites.map((s, i) => <g key={i}><rect x={X(s.x) - 46} y={Y(s.y) - 34} width="92" height="62" fill={i === d.top ? '#a63f1e' : '#b98a6a'} rx="3" />
        <text x={X(s.x)} y={Y(s.y) - 12} textAnchor="middle" className="t1">{s.name}</text><text x={X(s.x)} y={Y(s.y) + 6} textAnchor="middle" className="t2">{d.stage[i]}</text>
        <text x={X(s.x)} y={Y(s.y) + 22} textAnchor="middle" className="t2">{Math.round(d.est[i] * 1000)} g?</text></g>)}
      {r.lights.map(l => <circle key={l.id} cx={X(l.x)} cy={Y(l.y)} r="7" fill="#f0b323" stroke="#22140f" />)}
      {d.plan.sensors.map(j => <rect key={j} x={X(r.mobile[j].x) - 8} y={Y(r.mobile[j].y) - 8} width="16" height="16" fill="#fff" stroke="#22140f" strokeWidth="3" />)}
      {d.plan.carts.map(i => <path key={i} d={`M${X(r.sites[i].x) - 40} ${Y(r.sites[i].y) + (r.sites[i].y > 0 ? 40 : -47)}h28v9h-28z`} fill="#74b9e6" stroke="#22140f" strokeWidth="2" />)}
      <g transform={`translate(764 34) rotate(${d.dir + 180})`}><path d="M0 18V-12M-7 -4L0 -15L7 -4" stroke="var(--ink)" strokeWidth="4" fill="none" /></g><text x="764" y="68" textAnchor="middle" className="t3">wind</text>
    </svg></div>
    <p className="key"><i style={{ background: '#a63f1e' }} />Agents’ top source <i style={{ background: '#f0b323', borderRadius: 9 }} />Street-light sensor <i style={{ background: '#fff', border: '2px solid #22140f' }} />Mobile sensor <i style={{ background: '#74b9e6' }} />Mist cart</p>
    <div className="two">
      <div><h3>What the agents said</h3><ol className="log">{d.log.map((l, i) => <li key={i}><b>{l.agent}</b> {l.text}</li>)}</ol></div>
      <div><h3>True dust and the agents’ estimate</h3>
        <div className="rows st">{r.sites.map((s, i) => <div key={i}><span>{s.name}</span><div className="pair"><i style={{ width: d.true[i] / mx * 100 + '%' }} /><i style={{ width: d.est[i] / mx * 100 + '%' }} /></div><b>{Math.round(d.true[i] * 1000)} g</b></div>)}</div>
        <p className="key"><i className="a" />True <i className="b" />Estimated. {d.hit ? 'The agents picked the right site today.' : `The agents were wrong today. The dustiest site was ${r.sites[d.true.indexOf(Math.max(...d.true))].name}.`}</p>
        {q && <><h3>How the quantum circuit weighed the plans</h3>
          <p>100 plans are possible. Pure chance gives each one 1%. The circuit gave the best plan {pc(q.p_best)}.</p>
          <div className="rows st">{q.top.slice(0, 5).map((t, i) => <div key={i}><span>Mist {names(r.sites, t.carts)}, sensors {names(r.sites, t.sensors)}</span><div className="bar2"><i style={{ width: t.p / q.top[0].p * 100 + '%', background: t.best ? 'var(--net)' : 'var(--mist)' }} /></div><b>{pc(t.p)}</b></div>)}</div>
          <p className="key"><i className="d" />Best plan <i className="b" />Other plans</p></>}
      </div>
    </div>
    {!DEMO && <p><a className="act" href={streetCsvUrl('exact')}>Download street log (CSV)</a></p>}
  </section>
}

export function StreetPage() {
  return <>
    <div className="pagehead"><div><h2>Street agents and quantum planning</h2>
      <p>Five building sites share two mist carts and two mobile sensors. Six rule-based agents (Satellite, Edge, Trace, Quantum planner, Guard, Report) write their wishes into one shared cost; a 10-qubit QAOA circuit, simulated with PennyLane, samples plans that always respect the equipment limits, and a classical guard has the last word.</p></div></div>
    <main><Street />
      <section><h2>The shared cost</h2>
        <pre className="code">{`cost =  - dust it can stop        * x   (mist agent)
        + price of a visit        * x   (water)
        - days since last visit   * x   (fairness)
        - what we would learn     * y   (trace agent)
        - age of last clear image * y   (satellite agent)
        + mist spoils a sensor    * x*y (edge agent)
        + same view twice         * y*y (edge agent)`}</pre>
        <p className="soft">x: send a mist cart to a site (exactly 2). y: place a mobile sensor (exactly 2). The circuit starts in an equal mix of the 100 allowed plans (Dicke state) and mixes with XY gates, so it can never propose 3 carts or 1 sensor. <b>No quantum advantage is claimed</b>: a normal computer checks all 100 plans instantly.</p>
      </section></main>
  </>
}

export function ResultsPage() {
  const s = res.solver, t = res.street
  const bars = (L, max) => <div className="rows st">{L.map(([n, v, c]) => <div key={n}><span>{n}</span><div className="bar2"><i style={{ width: v[0] / max * 100 + '%', background: c || 'var(--soft)' }} /></div><b>{pc(v[0])}</b></div>)}</div>
  const ST = [['quantum', 'Quantum agents'], ['exact', 'Exact classical answer'], ['greedy', 'Greedy'], ['independent', 'Agents that do not negotiate'], ['random', 'Random plans'], ['no_satellite', 'Exact, no satellite'], ['no_mobile', 'Exact, no mobile sensors']]
  const LAB = { build: 'Building construction, 2 floors, 1 year', demolish: 'Building demolition, 2 floors, 3 months', borewell: 'Borewell drilling, 300 m, 10 days' }
  return <>
    <div className="pagehead"><div><h2>Research results (simulated)</h2>
      <p>Every number here is produced by <code>python research/run_experiments.py</code> (about 7 minutes) and stored in <code>research/results.json</code>. Brackets are 95% bootstrap intervals. Nothing has been checked against a real building site.</p></div></div>
    <main>
      <div className="two">
        <section><h3>How often each method finds the best plan</h3>
          {bars([['Quantum circuit, 32 samples', s.qaoa_32, 'var(--net)'], ['Quantum circuit, 8 samples', s.qaoa_8], ['Step-by-step classical (greedy)', s.greedy], ['Random, 32 samples', s.random_32], ['Agents that do not negotiate', s.independent]], 1)}
          <p className="soft">{res.setup.train} training problems, {res.setup.test} separate test problems. This shows the method works, not that quantum is faster.</p></section>
        <section><h3>Error in each site’s dust estimate (lower is better)</h3>
          {bars([['Quantum agents', t.quantum.error, 'var(--net)'], ['Exact classical answer', t.exact.error], ['No satellite', t.no_satellite.error], ['No mobile sensors', t.no_mobile.error], ['Agents that do not negotiate', t.independent.error]], .5)}
          <p className="soft">Negotiation cut the error. The dustiest site was still named on only {pc(t.quantum.top_site_found[0])} of days, below the 80% goal for a real pilot.</p></section>
      </div>
      <section><h2>Circuit depth</h2>
        <div className="scroll"><table className="tbl"><thead><tr><th>Circuit depth</th><th>Chance of the best plan in one sample</th></tr></thead><tbody>
          <tr><td>Pure chance</td><td>{(res.uniform.p_best * 100).toFixed(1)}%</td></tr>
          {res.depth.map(x => <tr key={x.p}><td>{x.p}</td><td>{ci1(x.p_best)}</td></tr>)}</tbody></table></div></section>
      <section><h2>{res.setup.streets} simulated streets, {res.setup.days} days each</h2>
        <div className="scroll"><table className="tbl"><thead><tr><th>Setup</th><th>Dust estimate error</th><th>Dustiest site named</th><th>Dust stopped</th><th>Clashes a day</th></tr></thead><tbody>
          {ST.map(([k, n]) => <tr key={k}><td>{n}</td><td>{ci(t[k].error)}</td><td>{ci(t[k].top_site_found)}</td><td>{ci(t[k].stopped_share)}</td><td>{t[k].clashes[0].toFixed(2)}</td></tr>)}</tbody></table></div>
        <p className="soft">A clash is a mobile sensor placed where mist spoils its reading. Quantum, exact and greedy planning gave nearly the same street results: the gain comes from negotiation, not from quantum computing.</p></section>
      <section><h2>One 30 × 40 ft site, three use cases</h2>
        <div className="scroll"><table className="tbl"><thead><tr><th>Use case</th><th>PM10 made</th><th>Stopped by water</th><th>Water</th></tr></thead><tbody>
          {Object.entries(res.sites).map(([k, v]) => <tr key={k}><td>{LAB[k]}</td><td>{g(v.raw_kg)}</td><td>{g(v.stopped_kg)}</td><td>{num(v.water_l)} L</td></tr>)}</tbody></table></div>
        <p className="soft">Borewell sensitivity: if the assumed release share is 10 times lower or higher, dust is {res.borewell.map(b => g(b.raw_kg)).join(', ')} for factors {res.borewell.map(b => b.factor + '×').join(', ')}.</p></section>
    </main>
  </>
}
