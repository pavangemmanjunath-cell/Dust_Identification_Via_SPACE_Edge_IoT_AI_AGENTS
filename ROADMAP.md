# Roadmap

DustOrbit AI is ongoing, AI-generated research work. Items below are intentions, not commitments.

## Current Stable Capabilities

- Day-by-day dust simulation for construction, demolition and truck-mounted borewell drilling; extensible use-case registry
- Five-site street with six negotiating agents, agent-composed QUBO, QAOA (simulated) with classical guard
- Local (offline) and space (live Sentinel-2) data sources; bare-soil index per site
- Edge-IoT ingest endpoint and sample device; dust/smoke/fog rule-based classifier
- Web app (seven pages), CLI, CSV export, 34 tests, reproducible experiments

## Near-Term Improvements

- Validate the live bare-soil series on sites with known start dates
- Persistent storage (SQLite/PostgreSQL) and device authentication for `/api/readings`
- Show live device readings inside the 3D site view
- Split tests into `unit/` and `integration/`; add front-end smoke tests to CI

## Research Extensions

- *Proposed:* field pilot with a certified PM10 monitor beside low-cost sensors at one site
- *Proposed:* measured borewell (truck-mounted rig) PM10 release share
- *Proposed:* **Satellite-as-a-Service** — city-wide detection of newly opened construction ground, linked to ground sensors
- *Proposed:* dust-exposure layers for public-health and allergy research, with ethics approval and health-research partners
- *Proposed:* larger streets and districts where exact search becomes costly; runs on quantum hardware
- *Proposed:* learned (rather than rule-based) smoke/dust/fog classifier trained on consented, anonymised data

## Community Contributions Welcome

New city data folders · new use cases · real sensor drivers · reproducibility reports · independent baselines · documentation and translations

## Long-Term Research Direction

A shared, open, space-to-edge monitoring framework that helps fast-growing cities attribute construction dust to sources and target control, evaluated against real measurements before any operational use.
