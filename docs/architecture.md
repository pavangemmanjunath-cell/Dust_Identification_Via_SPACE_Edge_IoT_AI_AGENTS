# Architecture

## System Context

DustOrbit AI runs on one machine as a Python service (FastAPI) and a browser app (React + Three.js). It reads local tables, optionally calls a public satellite catalogue, and optionally receives readings from Edge-IoT devices. Nobody else's systems are required.

```mermaid
flowchart LR
  U[Researcher / browser] -->|HTTP :5173 or :8000| W[Web app]
  W -->|/api| B[DustOrbit AI service<br/>FastAPI + dustorbit package]
  CLI[dustorbit CLI] --> B
  D[Edge-IoT device<br/>edge/edge_agent.py] -->|POST /api/readings| B
  B -->|read| T[(datasets/ tables<br/>configs/*.json)]
  B -->|space mode only| S[Earth Search STAC<br/>Sentinel-2 L2A COGs]
```

## Major Components

| Module (`backend/dustorbit/`) | Responsibility |
|---|---|
| `config.py` | Loads `configs/*.json` and env overrides; holds the data source (`local` / `space`) and data folder |
| `climate.py` | Reads background tables: monthly station PM10, wind, rain days; city median |
| `locations.py` | Reads `locations.csv`; attaches each area's monthly background |
| `simulation.py` | Day-by-day site model, control logic, events, classifier, advice; **use-case registry** |
| `agents.py` | World (hidden truth), six agents, shared-cost composition, street run and scoring |
| `quantum.py` | QUBO energies, Ising map, QAOA circuit, training, sampling; exact/greedy/independent/random baselines |
| `satellite.py` | STAC search, cloud-masked window read, bare-soil index, series |
| `main.py` | HTTP API, CSV exports, config endpoints, serves `frontend/dist` |
| `export.py` | Writes all simulated datasets to CSV |
| `cli.py` | `dustorbit` command |

| Front end (`frontend/src/`) | Responsibility |
|---|---|
| `App.jsx` | Shell, hash routing, shared state (areas, config); pages stay mounted once visited |
| `SitePage.jsx` | One use case in 3D, hourly dust, edge camera, events, stages, map, CSV |
| `ComparePage.jsx` | Three 3D scenes driven by one progress timeline; cumulative chart; comparison table |
| `EdgePage.jsx` | Device table, live readings feed, classifier playground |
| `Research.jsx` | Street agents & quantum page; research results page |
| `SpacePage.jsx` | Local configuration / Space connection tabs and data-source switch |
| `AboutPage.jsx` | AI-generated notice, disclaimer, citation, keywords |
| `scene.js` | Three.js scene: plot, house per floor, rubble, excavator, truck, borewell rig, devices, particles, edge-camera background subtraction |

## Data Flow

1. On start, `config` resolves the data folder; `climate` and `locations` load tables once.
2. `GET /api/simulate` → `simulate()` → JSON days (+ advice) → Site / Three-scenario pages → `scene.update()` per frame.
3. `GET /api/street` → `agents.run()` → per day: Satellite → Trace.predict → `compose()` → Planner (QAOA) → Guard → Edge → Trace.update → Report.
4. Space mode: `GET /api/satellite/scenes|series` → STAC search → rasterio window reads → BSI. Local mode: these return 409 and `/schedule` serves the simulated overpass plan.
5. `POST /api/readings` stores up to 5,000 readings in memory; the Edge IoT page polls them.

## Model / Algorithm Flow

```mermaid
flowchart TD
  P[Prior per site from known work stage] --> C[compose: agents add terms to Q 10x10]
  K[Kalman uncertainty] --> C
  A[Satellite image age] --> C
  C --> I[Ising h, J]
  I --> Q[QAOA depth 3, Dicke start, XY mixer]
  Q --> S[32 samples, best energy]
  S --> G{Guard: feasible and not worse than greedy?}
  G -- yes --> PL[Plan]
  G -- no --> GR[Greedy plan] --> PL
  PL --> E[Edge readings with mist interference]
  E --> K2[Kalman update] --> K
```

## Interfaces

HTTP API (see README and `/docs`), CLI (`dustorbit --help`), Python API (`from dustorbit.simulation import simulate, register_use_case`), CSV exports, JSON config.

## Storage

Read-only CSV tables and JSON config. Device readings in memory (lost on restart). Learnt angles in `angles.json`. No database.

## Dependencies

FastAPI, Uvicorn, httpx, NumPy, PennyLane, rasterio (Python); React, Three.js, Leaflet, Vite (web). External services: Earth Search STAC (space mode), Esri World Imagery tiles (map).

## Deployment / Execution Model

Local only. `start.bat` (Windows) starts the API on 127.0.0.1:8000 and the Vite dev server on 127.0.0.1:5173; the API also serves the built app. A static demo build (`npm run build:demo` + `scripts/make_demo_data.py`) runs without a backend.

## Extension Points

| Extension | How |
|---|---|
| New use case | `simulation.register_use_case(key, label, stages, days, mean_kg_per_day, water_at_tool=False)`; appears in the API, CLI and CSV export. The 3D scene draws only the built-in three. |
| New city | Folder with the five tables; `DUSTORBIT_DATA_DIR` or `local.data_dir` in a config file. See [ADAPT_TO_YOUR_CITY.md](ADAPT_TO_YOUR_CITY.md). |
| Other satellite catalogue | `space.stac_url`, `space.collection` in config (asset names must match Sentinel-2 L2A on Earth Search). |
| New agent / cost term | Add a term in `agents.compose()`; keep it a QUBO (linear or pairwise). |
| New solver | Function `(Q) -> plan index` in `quantum.py`; add to the `solver` options. |
| Real device | Replace `read_sensors()` in `edge/edge_agent.py`. |
| Narrative | `agents.run(..., narrator=fn)` writes a daily text (for example with a language model); it cannot change a plan. |

## Design Decisions

- **Rule-based agents, no LLM in the loop:** decisions are deterministic, testable and cheap; an optional narrator hook exists.
- **Feasibility by construction (XY mixer):** avoids penalty tuning and wasted infeasible samples.
- **Classical guard:** the quantum step can never make a plan worse than greedy.
- **Explicit local/space switch:** offline reproducibility by default in CI; no silent outbound calls.
- **Configuration over code for cities:** a city is a data folder.
- **Pages stay mounted:** avoids recreating WebGL contexts; contexts are released on dispose.

## Known Architectural Limitations

Single process, in-memory state, no authentication, configuration switch is global per server, module-level data loading (changing the data folder needs a restart), 3D scene limited to three use cases.
