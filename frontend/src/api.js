// The static demo build reads files made by the same Python simulation; the full app calls FastAPI.
export const DEMO = !!import.meta.env.VITE_DEMO
const get = async u => { const r = await fetch(u); if (!r.ok) throw new Error('Request failed: ' + r.status); return r.json() }
const post = async (u, body) => {
  const r = await fetch(u, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  if (!r.ok) throw new Error('Request failed: ' + r.status); return r.json()
}
export const getHealth = () => get('/api/health')
export const getConfig = () => get('/api/config')
export const setDataSource = data_source => fetch('/api/config/data-source', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ data_source }) })
  .then(r => { if (!r.ok) throw new Error('Request failed: ' + r.status); return r.json() })
export const getSchedule = () => get('/api/satellite/schedule')
export const getSatStatus = () => get('/api/satellite/status')
export const getLocations = () => get(DEMO ? 'data/locations.json' : '/api/locations')
export const getSim = async (mode, floors, loc) => {
  if (!DEMO) return get(`/api/simulate?mode=${mode}&floors=${floors}&location=${loc.id}`)
  const s = await get(`data/${mode}-${floors}.json`)
  for (const d of s.days) {               // demo files use the city median background
    const m = +d.date.slice(5, 7) - 1, add = d.bg * (loc.pm10_month[m] / s.city_month[m] - 1)
    d.bg += add
    for (const k in d.pm) d.pm[k] = Math.round((d.pm[k] + add) * 10) / 10
  }
  return s
}
export const getStreet = () => get(DEMO ? 'data/street.json' : '/api/street')
export const getSeries = (lat, lon) => get(`/api/satellite/series?lat=${lat}&lon=${lon}`)
export const getScenes = (lat, lon) => get(`/api/satellite/scenes?lat=${lat}&lon=${lon}`)
export const getReadings = (limit = 30) => get(`/api/readings?limit=${limit}`)
export const sendReading = r => post('/api/readings', r)
export const classify = s => post('/api/classify', s)
export const csvUrl = (mode, floors, loc) => `/api/export.csv?mode=${mode}&floors=${floors}&location=${loc}`
export const streetCsvUrl = (solver = 'exact') => `/api/export/street.csv?solver=${solver}`
