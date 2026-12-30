# DustOrbit AI

**Dust Identification via Space, IoT and AI Agents: A Quantum-Optimized Satellite-to-Edge Framework for Construction Dust Monitoring**

An open, AI-generated research framework that simulates how construction dust could be identified and controlled by combining Edge-IoT sensors, negotiating AI agents, a simulated quantum-optimization step and a Satellite-as-a-Service space-monitoring layer.

[![CI](https://github.com/pavangemmanjunath-cell/Dust_Identification_Via_SPACE_Edge_IoT_AI_AGENTS/actions/workflows/ci.yml/badge.svg)](https://github.com/pavangemmanjunath-cell/Dust_Identification_Via_SPACE_Edge_IoT_AI_AGENTS/actions/workflows/ci.yml)
[![License: Apache-2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](LICENSE)
![Python 3.11+](https://img.shields.io/badge/python-3.11%2B-blue)
[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25784870.svg)](https://doi.org/10.5281/zenodo.25784870)
![Status: research prototype](https://img.shields.io/badge/status-research%20prototype-orange)

> [!IMPORTANT]
> **AI-generated tool, ongoing work.** Large parts of the code, simulation, 3D scenes and text were generated with AI assistance and reviewed by the author. Site dust, sensor signals and agent decisions are a **simulation, not measurements**. The information may be incomplete or wrong. Do not use it for medical or allergy advice, health or safety decisions, fines, permits, legal claims or public accusations. The software is provided **"as is", without warranty**, and the author accepts **no responsibility or liability** for errors, loss or misuse (Apache-2.0, sections 7 and 8). Read [DISCLAIMER.md](DISCLAIMER.md).

**Idea and research direction:** Pavan Manjunath ([ORCID 0000-0002-2694-8807](https://orcid.org/0000-0002-2694-8807)).

**Looking for collaborators — everyone is welcome.** Please refer to, download and extend this work, including growing the space layer into a **Satellite-as-a-Service** for city-wide dust monitoring. See [Contributing](#contributing).

![Three-scenario view: construction, demolition and a truck-mounted borewell rig side by side](assets/screenshots/three-scenario-view.png)

---

## Contents

[Overview](#overview) · [Core problem](#core-problem-human-dust-exposure) · [Contributions](#key-contributions) · [How it differs](#how-this-work-differs) · [Architecture](#system-architecture) · [Methodology](#methodology) · [Structure](#repository-structure) · [Installation](#installation) · [Quick start](#quick-start) · [Usage](#usage) · [Dataset](#dataset) · [Reproducing](#reproducing-the-research) · [Benchmarks](#benchmarks) · [Tests](#tests) · [Demo](#demo) · [Limitations](#known-limitations) · [Citation](#software-citation) · [Impact](#research-impact--adoption) · [Contributing](#contributing) · [License](#license)

## Overview

DustOrbit AI is a research framework and web application for **construction-dust identification and control**. It models one building plot and one street at three levels:

| Layer | What it does here | Status |
|---|---|---|
| **Edge IoT (site)** | Four boundary PM sensors, a wind sensor, an edge gateway with a fixed camera, and a dust gun | Simulated; real devices can post to `POST /api/readings` |
| **Street** | Street-light sensors and two mobile sensors separate one site's dust from its neighbours' | Simulated |
| **Space** | Sentinel-2 scene search and a bare-soil index that notices newly opened ground | Implemented; live calls not yet validated against known sites |
| **AI agents + quantum** | Six rule-based agents share two mist carts and two mobile sensors; a 10-qubit QAOA circuit (simulated in PennyLane) samples plans | Implemented and benchmarked in simulation |

Three use cases are simulated day by day on a 30 × 40 ft (9.1 × 12.2 m) plot and shown in 3D, individually or **side by side in one view**:

1. **Building construction** (365 days)
2. **Building demolition** (90 days)
3. **Borewell drilling with a truck-mounted rig** (10 days)

New activities (for example road cutting) can be added through `register_use_case()`; a new city can be added through a data folder and a config file. Background air data comes from **real public monitors in one reference city (Bengaluru)**, used because it was openly available; the framework is not tied to that city.

**Intended users:** researchers in air quality, IoT, Earth observation, multi-agent systems and quantum optimization; students; city and public-health teams evaluating monitoring designs.

**Primary outputs:** daily dust, control and water estimates per use case; agent plans and estimate errors per street; bare-soil series per site; CSV exports of all of these.

## Core problem: human dust exposure

Construction, demolition and drilling put fine mineral dust into the air that neighbours, workers and children breathe. Dust exposure is associated in the medical literature with allergic and respiratory symptoms, and dry drilling or cutting of rock can release crystalline silica. Fast-growing cities, especially in developing nations, often have few continuous monitors: they show that the air is dusty but cannot say **which site** produced the dust or **whether control worked**.

DustOrbit AI explores a technical approach to this **human dust-allergy and respiratory-exposure problem**: attribute dust to sites and direct scarce control equipment where it helps most. It has **not** been tested on people or real sites and makes **no health claim**.

### Research questions

- **RQ1.** Can street and site sensors, wind and satellite-observed work stages together estimate each site's daily dust?
- **RQ2.** Does letting agents negotiate one shared plan beat each agent choosing for itself?
- **RQ3.** Can a small quantum circuit that respects equipment limits solve that shared plan reliably, compared with fair classical methods?
- **RQ4.** How much dust do construction, demolition and borewell drilling make per site, and how much water does control need?

## Key contributions

Only contributions present in this repository are listed.

**Scientific.** A transparent day-by-day dust model for three common site activities, built from cited emission factors and explicitly marked assumptions; a sensitivity range for the borewell case, where no published factor was found.

**Algorithmic.** An *agent-composed QUBO*: each agent (mist, water, fairness, trace, satellite, edge) writes its own terms into one shared cost over 10 binary choices, including interaction terms for conflicts (mist spoils a sensor; two sensors see the same thing). It is solved by QAOA with a Dicke start state and XY mixer, so the circuit never proposes a plan that breaks equipment limits, plus a classical guard. A Kalman-filter trace agent closes the loop between sensing and planning.

**Software.** An installable Python package (`dustorbit`) with a FastAPI service, CLI, use-case registry, local/space data-source configuration, a React + Three.js web app with seven pages, a sample Edge-IoT device, and CSV export of every dataset.

**Reproducibility.** Fixed seeds, one command that regenerates every published number, 34 automated tests, CI, and documentation of every assumption.

## How this work differs

| Existing approach | Limitation | Approach implemented here | Resulting technical difference |
|---|---|---|---|
| City reference monitors | Too sparse to attribute dust to one site | Site + street + space layers fused by a trace agent | Per-site estimates with uncertainty (simulated) |
| Each control or sensing tool planned separately | Tools interfere: mist reads as dust on low-cost sensors | One shared cost with explicit conflict terms | Fewer clashes (1.20 → 0.15 a day in simulation) |
| Penalty-based QUBO for constrained choices | Penalty weights must be tuned; infeasible samples | Dicke state + XY mixer keeps every sample feasible | No penalty weights; 100% feasible samples |
| Satellite imagery used for land cover | Pixels (10 m) too coarse for one house's dust | Bare-soil index used only to confirm work stages | Honest role for space data; stated limits |

No superiority over classical solvers is claimed: in this problem size a laptop finds the exact optimum instantly. See [docs/novelty.md](docs/novelty.md).

## System architecture

```mermaid
flowchart LR
  subgraph Space["Space layer (Satellite-as-a-Service)"]
    S2[Sentinel-2 STAC catalogue] --> BSI[Bare-soil index per site]
    SCH[Simulated overpass schedule<br/>local mode]
  end
  subgraph Edge["Edge IoT layer (site)"]
    PM[4 boundary PM sensors + wind] --> GW[Edge gateway<br/>background subtraction,<br/>dust/smoke/fog label]
    CAM[Fixed camera] --> GW
    GW --> GUN[Dust gun / water at drill bit]
  end
  subgraph Street["Street layer"]
    SL[Street-light sensors] & MOB[2 mobile sensors]
  end
  subgraph Agents["AI agents"]
    SAT[Satellite agent] --> Q[Shared QUBO cost]
    EDG[Edge agent] --> Q
    TR[Trace agent<br/>Kalman + Gaussian plume] --> Q
    Q --> QA[Quantum planner<br/>QAOA, PennyLane] --> GD[Guard agent<br/>classical check] --> RP[Report agent<br/>human approval]
  end
  BSI --> SAT
  SCH --> SAT
  GW --> EDG
  SL & MOB --> EDG
  EDG --> TR
  GD -->|mist carts, mobile sensors| Street
  API[FastAPI + CLI] --- Agents
  WEB[React + Three.js web app] --- API
```

Component details, data flow and design decisions: [docs/architecture.md](docs/architecture.md).

## Methodology

**Input** public background PM10, wind and rain days → **preprocessing** cleaning and monthly/hourly medians ([scripts/build_dataset.py](scripts/build_dataset.py)) → **model** emission factors × stage profile × weather, hourly plume above background → **control** mist pulses or water at the drill bit when dust exceeds 15 µg/m³ over background → **agents** compose one QUBO → **optimization** QAOA sampling + classical guard → **output** daily dust, water, plans, estimates → **evaluation** 200 held-out QUBOs and 60 simulated streets with bootstrap intervals.

Full formulation, assumptions and threats to validity: [docs/methodology.md](docs/methodology.md).

## Repository structure

```
.
├── backend/
│   ├── dustorbit/            Python package: simulation, agents, quantum, satellite, config, API, CLI, export
│   └── tests/                34 automated tests
├── frontend/                 React + Three.js web app (prebuilt in frontend/dist)
├── datasets/                 Reference-city tables (real public data) + locations.csv
├── configs/                  default.json (space connected), local-offline.json
├── research/                 run_experiments.py, results.json, RESULTS.md
├── benchmarks/               Benchmark description
├── examples/                 quickstart.py, add_use_case.py
├── edge/                     Sample Edge-IoT device (synthetic readings)
├── scripts/                  export_datasets.py, build_dataset.py, make_demo_data.py
├── docs/                     Architecture, methodology, use cases, reproducibility, limitations, ...
├── assets/screenshots/       Screenshots of the web app
├── start.bat                 Windows: starts backend + frontend and opens the browser
├── pyproject.toml            Package metadata and `dustorbit` command
└── CITATION.cff              Citation metadata
```

## Installation

Requires **Python 3.11+**. Node.js 20.19+ is only needed to change or develop the web app; a built copy is included.

```bash
git clone https://github.com/pavangemmanjunath-cell/Dust_Identification_Via_SPACE_Edge_IoT_AI_AGENTS.git
cd Dust_Identification_Via_SPACE_Edge_IoT_AI_AGENTS
python -m venv .venv
# Linux/macOS:
source .venv/bin/activate
# Windows:
.venv\Scripts\activate
pip install -e ".[test]"
```

Install in **editable mode** (`-e`): the package reads `configs/` and `datasets/` from the repository folder. `pip install -r backend/requirements.txt` also works if you prefer not to install the package.

**Windows one-click:** double-click **`start.bat`**. It installs missing dependencies, opens a backend window (port 8000) and a frontend window (port 5173), waits until both answer, and opens the browser. Individual launchers: `start_backend.bat`, `start_frontend.bat`, `start_edge_device.bat`, `run_tests.bat`.

## Quick start

```bash
python examples/quickstart.py
```

Expected output (a few seconds, deterministic):

```
Use case                                  days  PM10 made  stopped   water L
Building construction                      365     8.14kg     36%   113,238
Building demolition                         90     3.75kg     45%    45,901
Borewell drilling (truck-mounted rig)       10     1.76kg     59%    17,252
```

Then start the app and open http://localhost:8000:

```bash
dustorbit serve            # or: cd backend && python -m uvicorn dustorbit.main:app --port 8000
```

## Usage

### Web app (seven pages)

| Page | What you can do |
|---|---|
| Site simulation | Play one use case day by day in 3D; inspect sensors, hourly dust, edge camera, stages, advice; download CSV |
| Three-scenario view | Construction, demolition and borewell rig side by side on one timeline; cumulative chart; comparison table |
| Edge IoT | Live device feed, send a test reading, try the dust/smoke/fog classifier |
| Street agents & quantum | Five sites, six agents, the agents' log, true vs estimated dust, QAOA plan probabilities |
| Space monitoring | **Local configuration** tab (offline tables, simulated overpasses) and **Space connection** tab (live Sentinel-2 scenes, bare-soil series), with a switch between them |
| Research results | All benchmark tables from `research/results.json` |
| About & disclaimer | AI-generated notice, liability disclaimer, citation, collaborators wanted |

### Command line

```bash
dustorbit use-cases
dustorbit simulate --mode borewell --location hsr --csv borewell.csv
dustorbit street --days 30 --seed 7 --solver qaoa
dustorbit export --out my_export        # every dataset as CSV
dustorbit config
```

### Data sources: local or space

| Mode | Behaviour | How to select |
|---|---|---|
| `local` | Offline. Local tables only; satellite passes simulated; satellite endpoints return HTTP 409 | `configs/local-offline.json`, `DUSTORBIT_DATA_SOURCE=local`, or the Space page switch |
| `space` | Adds live Sentinel-2 calls to the public Earth Search catalogue (no key) | `configs/default.json` (default) or the switch |

### API (selected)

| Call | Returns |
|---|---|
| `GET /api/health` | Name, version, `ai_generated: true`, disclaimer |
| `GET /api/use-cases` | Registered use cases and their stages |
| `GET /api/simulate?mode=borewell&location=hsr` | One site, day by day |
| `GET /api/export.csv?mode=build` | Daily site data as CSV |
| `GET /api/street?solver=qaoa` | Five-site street run by the agents |
| `GET /api/export/street.csv` | Street log as CSV |
| `GET /api/config`, `PUT /api/config/data-source` | Active configuration; switch local/space |
| `GET /api/satellite/status`, `/scenes`, `/series`, `/schedule` | Space layer |
| `POST /api/classify` | Dust, smoke, fog or "not sure" |
| `POST /api/readings`, `GET /api/readings` | Edge-IoT ingest (in memory, no authentication) |

Interactive documentation: http://localhost:8000/docs.

### Extending the framework

- **New city:** [docs/ADAPT_TO_YOUR_CITY.md](docs/ADAPT_TO_YOUR_CITY.md)
- **New use case:** [examples/add_use_case.py](examples/add_use_case.py) and [docs/architecture.md](docs/architecture.md#extension-points)
- **Real device:** replace `read_sensors()` in [edge/edge_agent.py](edge/edge_agent.py)

## Dataset

| Item | Detail |
|---|---|
| Name | Reference-city background air-quality tables |
| Source | CPCB data through *India CPCB Air Quality* archive by V. Matthew, version 2026.12.18 |
| License | ODbL 1.0 (derived tables); climate normals CC BY-SA 4.0 |
| Type | **Real** public monitor data (aggregated); all site dust is **simulated** |
| Coverage | 14 stations, 1 Jan 2025 – 16 Dec 2026, 789,027 records read, 686,121 of 696,028 PM10 readings kept |
| Preprocessing | Range filter, stuck-sensor filter, PM2.5 ≤ PM10 check, monthly and hourly medians |

Details: [datasets/README.md](datasets/README.md) and [DATA_CARD.md](DATA_CARD.md). Generated CSVs (simulation output) are written to `datasets/generated/` by `dustorbit export`.

## Reproducing the research

```bash
python research/run_experiments.py      # about 7 minutes on a laptop CPU
```

This regenerates `research/results.json` (and the learnt circuit angles) with fixed seeds. Steps, expected values and sources of non-determinism: [docs/reproducibility.md](docs/reproducibility.md).

## Benchmarks

All results are **simulated**; 95% bootstrap intervals in brackets. Source: [research/RESULTS.md](research/RESULTS.md). Produced with 0.2.0 and re-run on 2026-12-30: all 91 values reproduced exactly.

| Question | Result |
|---|---|
| QAOA (depth 3, 32 samples) finds the best of 100 plans | 97.0% (94.5–99.0) of 200 held-out problems |
| Greedy classical | 75.5% (69.5–81.5) |
| Random, 32 samples | 22.5% (17.0–28.5) |
| Dust-estimate error, negotiating agents vs agents choosing alone | 38.1% vs 44.5% |
| Dustiest site named correctly | 66.6% of days (pilot goal: 80%, **not met**) |
| Quantum advantage | **None claimed.** Exact classical search of 100 plans is instant and gives the same street results |

See [benchmarks/README.md](benchmarks/README.md).

## Tests

```bash
cd backend
python -m pytest -q        # 34 tests
```

Scope: emission totals and mass balance, hourly profile, rain logic, downwind sensor, classifier, QUBO ↔ Ising equivalence, feasibility of every solver, guard fallback, plume direction, repeatability, bare-soil index on a synthetic GeoTIFF, API endpoints, CSV exports, configuration and data-source switching, use-case registry, CLI, edge device.

## Demo

| | |
|---|---|
| ![Site simulation](assets/screenshots/site-simulation.png) | ![Edge IoT](assets/screenshots/edge-iot.png) |
| ![Street agents and quantum](assets/screenshots/street-agents-quantum.png) | ![Space monitoring, local configuration](assets/screenshots/space-local-configuration.png) |

## Known limitations

- Nothing has been checked against a real building site; every site number is simulated.
- Construction factors come from a US EPA average; demolition from a 1993 Californian handbook; the borewell release share is an assumption (sensitivity: 0.2–18 kg).
- The agents' plume model has the same form as the simulated world and they receive perfect wind: real streets will be harder.
- Live satellite calls are untested against sites with known start dates; 10 m pixels cannot see one house's dust.
- `/api/readings` and `/api/config/data-source` have no authentication.

Full list: [docs/limitations.md](docs/limitations.md).

## Research paper

Associated publication information will be added when available. A plain-language article draft is in [docs/MEDIUM_ARTICLE.md](docs/MEDIUM_ARTICLE.md).

## Software citation

Cite this repository with the metadata in [CITATION.cff](CITATION.cff) or GitHub's **"Cite this repository"** button.

- **DOI (all versions, always the latest):** [10.5281/zenodo.25784870](https://doi.org/10.5281/zenodo.25784870)
- **DOI of pre-release `RELEASE_1` (2026-12-30):** [10.5281/zenodo.25784871](https://doi.org/10.5281/zenodo.25784871)

```text
Manjunath, P. (2026). DustOrbit AI: Dust Identification via Space, IoT and AI Agents:
A Quantum-Optimized Satellite-to-Edge Framework for Construction Dust Monitoring
[Computer software]. Zenodo. https://doi.org/10.5281/zenodo.25784870
```

## Research impact & adoption

No independently verified entries documented yet. Verified citations, forks, extensions and uses will be recorded with evidence in [docs/research-impact.md](docs/research-impact.md).

## Contributing

Bug reports, reproducibility studies, real measurements, new datasets (where licensing permits), new use cases, new cities, Satellite-as-a-Service extensions, quantum-hardware runs and independent comparisons are all welcome. Start with [CONTRIBUTING.md](CONTRIBUTING.md); please follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## Roadmap

[ROADMAP.md](ROADMAP.md)

## Security

Do not report vulnerabilities in public issues. See [SECURITY.md](SECURITY.md).

## Support

[SUPPORT.md](SUPPORT.md)

## License

Code: [Apache License 2.0](LICENSE). Text and figures in `docs/`, `research/` and this README: CC BY 4.0. Derived air data in `datasets/`: ODbL 1.0. Keep [NOTICE](NOTICE) with any copy.

## Authors and contributors

**Pavan Manjunath** — originator of the idea, research direction and design. ORCID [0000-0002-2694-8807](https://orcid.org/0000-0002-2694-8807). See [AUTHORS.md](AUTHORS.md).

## Keywords

construction dust · dust allergy · respiratory wellbeing · PM10 · air-quality monitoring · Edge AI · Edge IoT · Internet of Things · agentic AI · multi-agent systems · quantum computing · QAOA · quantum optimization · PennyLane · digital twin · Satellite-as-a-Service · space monitoring · Earth observation · Sentinel-2 · remote sensing · smart cities · climate tech · environmental monitoring · public health · developing nations · sustainable construction · open research software
