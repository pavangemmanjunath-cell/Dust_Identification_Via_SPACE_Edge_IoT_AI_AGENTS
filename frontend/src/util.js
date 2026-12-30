// Shared formatting and identity. Neutral international formats (day month year, comma thousands).
export const NAME = 'DustOrbit AI'
export const FULL_NAME = 'Dust Identification via Space, IoT and AI Agents: A Quantum-Optimized Satellite-to-Edge Framework for Construction Dust Monitoring'
export const VERSION = '0.3.0'
export const ORCID = 'https://orcid.org/0000-0002-2694-8807'

export const fmt = d => new Date(d + 'T00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
export const mon = d => new Date(d + 'T00:00').toLocaleDateString('en-GB', { month: 'short' })
export const num = v => Math.round(v).toLocaleString('en-US')
export const g = kg => kg >= 1 ? kg.toFixed(2) + ' kg' : Math.round(kg * 1000) + ' g'
export const hr = h => (h % 12 || 12) + (h < 12 ? ' am' : ' pm')
export const pc = v => Math.round(v * 100) + '%'
export const COMPASS = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west']

export const USE_CASES = {
  build: { label: 'Building construction', short: 'Construction', days: '1 year', color: 'var(--earth)', hex: '#a63f1e' },
  demolish: { label: 'Building demolition', short: 'Demolition', days: '3 months', color: 'var(--violet)', hex: '#6b4fa0' },
  borewell: { label: 'Borewell drilling (truck-mounted rig)', short: 'Borewell rig', days: '10 days', color: 'var(--mist)', hex: '#2f7fb5' },
}
export const MODES = Object.keys(USE_CASES)

// Busiest moment of a simulated day: the first mist pulse, else the dustiest hour.
export const busyHour = d => d.mist[0] ?? d.hourly.indexOf(Math.max(...d.hourly))

export function cumulative(days) {
  let raw = 0, net = 0, water = 0, est = 0
  return days.map(x => ({ raw: raw += x.raw, net: net += x.net, water: water += x.water, est: est += x.est }))
}
