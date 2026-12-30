# Technical Positioning

This page explains measurable technical distinctions. It does not claim the work is "novel" in a broad sense; the literature check behind it was a short web search, not a systematic review.

## Existing Approaches

1. **Reference and low-cost monitor networks** that report city or neighbourhood air quality.
2. **Site-boundary monitoring** at large construction projects (upwind/downwind gauges).
3. **Satellite land-cover and aerosol products** for regional dust and change detection.
4. **Constrained combinatorial optimisation with QAOA**, usually with penalty terms (for example sensor placement).
5. **Multi-agent planning** where each tool or team optimises its own objective.

## Limitations Addressed

- Sparse networks cannot attribute dust to one site.
- Control (water mist) and sensing interfere: droplets read as dust on low-cost optical sensors.
- Penalty-based QUBOs need tuning and waste samples on infeasible plans.
- 10 m satellite pixels cannot see one house's dust.

## Approach Implemented in This Repository

Three sensing layers fused by a Kalman trace agent; six agents writing terms into **one** shared QUBO including explicit conflict terms; a QAOA circuit that preserves the equipment constraints by construction (Dicke start, XY mixer) with a classical guard; a space layer used only for work-stage confirmation, with local and live data sources.

## Technical Differences

| Aspect | Typical approach | Here | Measured in simulation |
|---|---|---|---|
| Planning of control vs sensing | Separate | Joint, with x·y conflict terms | Clashes 1.20 → 0.15 per day |
| Estimate quality | Per-tool | Shared plan feeds trace agent | Error 44.5% → 38.1% |
| Constraint handling in QAOA | Penalties | Feasible subspace only | 100% feasible samples (tested) |
| Role of satellite | Measure dust | Confirm work stage | Error −3.0 points; no clear gain in naming the top site |

## Research Hypothesis

Negotiation through one shared cost improves attribution and reduces tool conflicts relative to independent agents; a constraint-preserving QAOA can match exact solutions on this problem class with few samples.

## Evidence Currently Available

Simulation only: 200 held-out QUBOs and 60 simulated streets with bootstrap intervals ([research/RESULTS.md](../research/RESULTS.md)).

## Evidence Still Required

Field measurements at real sites with a certified monitor; real wind uncertainty; validation of the live bare-soil series; larger problems where exact search is costly; quantum-hardware runs; an independent literature review.

## Limitations

No quantum advantage; model circularity between world and trace agent; hand-set weights; single reference city. See [limitations.md](limitations.md).
