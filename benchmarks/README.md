# Benchmarks

The benchmark code lives in [`research/run_experiments.py`](../research/run_experiments.py); machine-readable results are in [`research/results.json`](../research/results.json) and a readable summary in [`research/RESULTS.md`](../research/RESULTS.md). All results are **simulated**.

## Objective

1. Does the constraint-preserving QAOA circuit find the best daily plan (RQ3)?
2. Does agent negotiation through one shared cost improve estimates and avoid clashes compared with agents choosing alone (RQ2)?
3. What do the satellite and mobile-sensor layers add (RQ1)?
4. How much dust and water do the three use cases involve (RQ4)?

## Baselines

Exact enumeration of all 100 feasible plans · greedy (adds the cheapest next choice seeing all interactions) · random feasible plans (8 or 32 samples) · independent agents (diagonal terms only) · ablations without satellite or without mobile sensors.

## Environment

CPU only; PennyLane `default.qubit` simulator. Published numbers were produced with the 0.2.0 code; runtime about 7 minutes on a laptop. Hardware details of the original run: not documented.

## Dataset

Simulated QUBO problems and streets built on the reference-city background tables. Seeds: training 1000–1011, test 2000–2011, streets 3000–3059.

## Metrics

Probability of the optimal plan; share of problems where the optimum is found; dust-estimate error (Σ|est − true| / Σ true); share of days the dustiest site is named; share of dust stopped; clashes per day. 95% bootstrap intervals (4,000 resamples).

## Command

```bash
python research/run_experiments.py
```

## Results

| Method | Finds the best plan |
|---|---|
| QAOA depth 3, 32 samples | 97.0% (94.5–99.0) |
| QAOA depth 3, 8 samples | 68.5% (62.0–75.0) |
| Greedy | 75.5% (69.5–81.5) |
| Random, 32 samples | 22.5% (17.0–28.5) |
| Independent agents | 21.5% (16.0–27.0) |

| Street setup (60 streets) | Estimate error | Dustiest site named | Clashes/day |
|---|---|---|---|
| Quantum agents | 38.1% | 66.6% | 0.15 |
| Exact classical | 38.1% | 66.6% | 0.14 |
| Greedy | 38.5% | 67.4% | 0.25 |
| Independent agents | 44.5% | 63.4% | 1.20 |
| Random plans | 40.0% | 65.0% | 0.78 |

## Limitations

No quantum advantage is claimed: exact search is instant at this size. The agents' plume model matches the simulated world's and receives perfect wind. No real-world benchmark exists yet; formal comparison against field data is future work.
