# Changelog

All notable changes to this project will be documented in this file.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.3.0] - Not yet released

Pre-release `RELEASE_1` published on GitHub on 2026-12-30 and archived by Zenodo: version DOI [10.5281/zenodo.25784871](https://doi.org/10.5281/zenodo.25784871), concept DOI [10.5281/zenodo.25784870](https://doi.org/10.5281/zenodo.25784870). The final 0.3.0 release is still to come.

### Added
- Project identity **DustOrbit AI: Dust Identification via Space, IoT and AI Agents: A Quantum-Optimized Satellite-to-Edge Framework for Construction Dust Monitoring**, with AI-generated and work-in-progress notices in the app, API (`/api/health`), README and DISCLAIMER.
- Installable Python package `dustorbit` (`pyproject.toml`) with a `dustorbit` command: `serve`, `simulate`, `street`, `export`, `use-cases`, `config`.
- Use-case registry `register_use_case()` and `GET /api/use-cases`; example `examples/add_use_case.py`.
- Configuration layer (`configs/default.json`, `configs/local-offline.json`, `DUSTORBIT_CONFIG`, `DUSTORBIT_DATA_SOURCE`, `DUSTORBIT_DATA_DIR`) with two data sources: **local** (offline) and **space** (live Sentinel-2); `GET /api/config`, `PUT /api/config/data-source`, `GET /api/satellite/status`, `GET /api/satellite/schedule`.
- Area list moved from code to `datasets/locations.csv`, so other cities can be added without code changes.
- Web app restructured into seven pages: Site simulation, **Three-scenario view** (construction, demolition and truck-mounted borewell rig side by side on one timeline), Edge IoT (live feed, test reading, classifier), Street agents & quantum, Space monitoring (Local configuration / Space connection tabs), Research results, About & disclaimer.
- Data extraction: `GET /api/export/street.csv`, `scripts/export_datasets.py` / `dustorbit export` (all use cases, scenario summary, street log, locations).
- Edge device CLI options (`--url`, `--device-id`, `--interval`, `--count`).
- Windows launchers: `start.bat`, `start_backend.bat`, `start_frontend.bat`, `start_edge_device.bat`, `run_tests.bat`.
- 12 new tests (34 in total); GitHub Actions CI; issue and PR templates; Dependabot.
- Documentation: architecture, methodology, novelty, use cases, reproducibility, research impact, limitations, release guide, adapting to a new city; MODEL_CARD, DATA_CARD, AUTHORS, ROADMAP, SUPPORT, SECURITY, CODE_OF_CONDUCT; screenshots.

### Changed
- Python package renamed from `app` to `dustorbit` (`uvicorn dustorbit.main:app`).
- `data/` renamed to `datasets/` with city-neutral file names (`monthly_pm.csv`, `hourly_pm.csv`, `monthly_wind.csv`, `climate_normals.csv`); `make_demo_data.py` and `build_dataset.py` moved to `scripts/`; `build_dataset.py` gained `--city`.
- Neutral international presentation: system fonts instead of a web font (no external font request), day-month-year dates, comma thousands.
- `docs/METHOD.md` merged into `docs/methodology.md`.
- CSV download names now start with `dustorbit-`.

### Fixed
- WebGL contexts are released when a 3D view is closed.
- Missing favicon no longer produces a 404.

### Security
- Launch scripts bind servers to `127.0.0.1`. Unauthenticated routes are documented in SECURITY.md.

## [0.2.0] - 2026-12-30

### Added
- First public research demo (earlier name): single-site simulation of construction, demolition and borewell drilling; five-site street with six agents; QAOA planner in PennyLane; Sentinel-2 bare-soil index; reference-city background data; experiments and results.
