# Methodology

All site-level quantities below are **simulated**. Constants marked ASSUMPTION in the code must be replaced with field data before any result is used for a decision.

## Research Objective

Explore whether site sensors, street sensors, satellite-observed work stages and negotiating agents can attribute construction dust to individual sites and direct scarce control equipment, and whether a constraint-preserving quantum circuit can solve the agents' shared plan reliably (RQ1–RQ4, see README).

## Inputs

| Input | Source | Real or simulated |
|---|---|---|
| Background PM10 by station and month, hourly profile | Public monitors, reference city | Real (aggregated) |
| Wind speed, direction, spread by month | Public monitors | Real (aggregated) |
| Rainy days by month | 1991–2020 climate normals | Real (secondary source) |
| Emission factors | US EPA, SCAQMD; borewell assumed | Cited / assumed |
| Site dust, sensor readings, events, satellite cloudiness | Generated | Simulated |

## Data Preparation

See [datasets/README.md](../datasets/README.md): range and stuck-sensor filters, PM2.5 ≤ PM10, monthly and hourly medians.

## Three Sensing Layers

| Layer | Devices | Job |
|---|---|---|
| Site (Edge IoT) | 4 boundary PM sensors, wind sensor, camera, edge gateway, dust gun | Measure upwind and downwind, start mist |
| Street | Street-light sensors, 2 mobile sensors | Separate one site's dust from another's |
| Space | Sentinel-2, about every 5 days | See new ground work through a bare-soil index; it does **not** measure dust |

Bare-soil index: `BSI = ((SWIR + red) − (NIR + blue)) / ((SWIR + red) + (NIR + blue))`.

## Model: Dust for One Site

| Use case | Starting value | Status |
|---|---|---|
| Construction, 365 days | 0.032 short tons PM10 per acre per month (US EPA inventory, single-family homes) | Cited, not local |
| Demolition, 90 days | 0.00042 lb PM10 per cubic foot of building (SCAQMD CEQA Handbook 1993, Table A9-9-H), plus 30% for debris | Cited + ASSUMPTION |
| Borewell drilling (truck-mounted rig), 10 days | 300 m × 165 mm hole in rock of 2.7 t/m³; 0.01% of drilled rock released as PM10 when dry | **ASSUMPTION** (tested 0.1×–10×) |
| Mist | A 35-minute pulse halves dust for 3 hours | Based on CEEW's Gurugram PM2.5 field result (45–70% for 3–4 h) |
| Water at the drill bit | 227 L/h (OSHA 3362, upper value), 60% reduction | Flow cited, reduction assumed |

### Mathematical Formulation

For day *i* in stage *s* with relative level *L_s*:

- Mean job rate *m* (kg/day) from the emission factor; unit rate *u = m · f_local / mean(L)*.
- Daily release *q_i = u · L_s · ε_i · g_floors · w_sunday · w_rain*, with *ε_i ~ LogNormal(0, 0.35)*; *g_floors = 0.6 + 0.2·floors* for floor-dependent stages; *w_sunday = 0.1* (not for drilling); *w_rain = 0.3*.
- Hourly concentration above background at the plume: *c_h = q_i · w_h · 10⁹ / 3600 / (U · A)*, where *w_h* is the work-hour profile (sums to 1), *U* the wind speed and *A = 48 m²* the mixing cross-section (ASSUMPTION).
- Control: if *c_h > 15 µg/m³* a mist pulse starts (not in rain) and works for 3 h with efficiency 0.5; drilling uses water at the bit (0.6) whenever above threshold.
- Boundary sensors: *PM_b = (background + c̄ · max(0, cos(θ_b − θ_wind − 180°))²) · N(1, 0.04)*.
- Mass balance: made = left in air + stopped (tested).

### Street Agents

| Agent | What it does |
|---|---|
| Satellite | Updates each site's work stage after a clear pass |
| Edge | Reads sensors; marks readings near mist as weak (4× error, +25 µg/m³ bias) |
| Trace | Kalman filter with a Gaussian plume; each site's dust and its uncertainty |
| Quantum planner | Merges all wishes into one cost and samples plans |
| Guard | Rejects invalid plans; uses the classical plan if it is better |
| Report | Drafts a private notice that a person must approve |

### Agent-Composed QUBO

Ten binary choices per day: *x_i* = mist cart to site *i* (exactly 2), *y_j* = mobile sensor at spot *j* (exactly 2).

```
cost =  − dust it can stop      · x   (mist)        + price of a visit · x   (water)
        − days since last visit · x   (fairness)    − what we would learn · y (trace)
        − age of last clear image · y (satellite)
        + mist spoils sensor · x·y    (edge)        + same view twice · y·y  (edge)
```

Weights: mist 1.0, water 0.15, fairness 0.12, trace 1.0, stale 0.1, conflict 0.6, overlap 0.4 (hand-set ASSUMPTIONS).

## Optimization

QAOA in PennyLane on 10 simulated qubits: (1) start in the equal superposition of the 100 feasible plans (Dicke-type state); (2) cost layer from the Ising form of the QUBO; (3) XY mixer within the carts and within the sensors, which moves a cart between sites but never creates one, so no penalty weights are needed; (4) depth 3; one set of angles learnt on 14 problems (Adam) and reused; (5) 32 samples, keep the best; (6) classical guard has the last word.

## Inference / Execution

Each simulated day: world update → satellite agent → trace predict → compose QUBO → plan → guard → edge readings → trace update → report.

## Outputs

Daily dust made, left and stopped; water; sensor readings; events and labels; per-site estimates and uncertainty; plans; QAOA plan probabilities.

## Evaluation, Baselines and Metrics

See [benchmarks/README.md](../benchmarks/README.md).

## Experimental Configuration

Seeds: training 1000–1011, test 2000–2011, streets 3000–3059; 30 days per street; months spread by `seed % 12`.

## Assumptions

Listed in code as ASSUMPTION and in the tables above; the most influential are the borewell release share, mist efficiency, plume cross-section, sensor error and cost weights.

## Threats to Validity

- **Model circularity:** the trace agent's plume has the same form as the simulated world.
- **Perfect wind:** agents receive the true wind forecast.
- **Foreign factors:** emission factors come from US sources.
- **No field data:** nothing is validated against a real site.
- **Small problem:** quantum results say nothing about advantage at scale.

## Related Work

- San Martin et al. (2024), QAOA for sensor placement in bridges: https://doi.org/10.1155/2024/6681342
- Hybrid quantum-classical scheduling in satellite-ground edge networks (2026): https://arxiv.org/abs/2610.05651
- Q-SCALE, quantum machine learning to calibrate dust sensors (2024): https://arxiv.org/abs/2410.02998
- DustNet++, dust density from images (2025): https://doi.org/10.1007/s11263-025-02376-9
- CEEW, construction dust at a Gurugram site: https://www.ceew.in/publications/how-does-construction-contribute-to-dust-Pollution-in-gurugram

These references were carried over from version 0.2.0 and should be re-checked before citing.
