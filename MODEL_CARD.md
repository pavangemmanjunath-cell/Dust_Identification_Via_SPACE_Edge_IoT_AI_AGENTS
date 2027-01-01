# Model Card

DustOrbit AI contains no large or neural model. It has two small decision components that behave like models and are documented here.

## Model Details

| Component | Type | Parameters | File |
|---|---|---|---|
| QAOA planner | Variational quantum circuit, depth 3, 10 qubits, Dicke start state, XY mixer, simulated with PennyLane `default.qubit` | 6 angles, learnt once | `backend/dustorbit/quantum.py`, `backend/dustorbit/angles.json` |
| Event classifier | Hand-written rules over 4 signals (PM10/PM2.5, laser depolarisation, CO, RH) with a "not sure" margin | None learnt | `backend/dustorbit/simulation.py` (`classify`) |
| Trace agent | Kalman filter on per-site dust multipliers with a Gaussian plume | Noise levels set by hand (ASSUMPTION) | `backend/dustorbit/agents.py` |

Version 0.3.0. Author: Pavan Manjunath. AI-assisted implementation.

## Intended Use

Research and teaching: studying agent-composed optimisation, constraint-preserving QAOA and sensor fusion for construction-dust monitoring **in simulation**.

## Out-of-Scope Use

Operational dust control, enforcement, health or allergy decisions, worker safety, any claim of quantum advantage.

## Training Data

QAOA angles: 14 QUBO problems sampled from simulated streets (seeds 1000–1011), learnt with Adam (70 steps, 2 restarts). The classifier is not trained; its thresholds were chosen by hand against synthetic signals.

## Evaluation Data

200 held-out QUBO problems from simulated streets with a separate seed range (2000–2011); 60 simulated streets × 30 days (seeds 3000–3059).

## Metrics and Performance (simulated)

| Metric | Value (95% bootstrap CI) |
|---|---|
| Probability of the best plan in one sample (depth 3) | 16.2% (15.2–17.2) vs 1.0% by chance |
| Best plan found with 32 samples | 97.0% (94.5–99.0) |
| Greedy classical / random 32 samples | 75.5% / 22.5% |
| Street dust-estimate error (quantum agents) | 38.1% |

Source: `research/results.json`. Classifier accuracy on real signals: **not measured**.

## Limitations

The problem (100 feasible plans) is trivially solved exactly by a classical computer; the circuit is a tested building block, not a faster solver. Angles were learnt on one simulated distribution. The classifier's laser signal is untested with hardware, and public data showed PM ratio and CO barely separate smoke from dust.

## Bias and Fairness Considerations

A fairness term in the shared cost stops any site being ignored for long. Rankings of "dustiest site" are simulated and must never be used to name real households or builders.

## Ethical Considerations

Reports are drafted for **private** notices that a person must approve. No public naming. Real deployments need consent for sensors and cameras.

## Security Considerations

The planner has no external inputs beyond the cost matrix. The API that exposes it is unauthenticated (see SECURITY.md).

## Reproducibility

`python research/run_experiments.py` regenerates the angles and all metrics with fixed seeds. See [Reproducing the research](README.md#reproducing-the-research) in the README.

## Version

0.3.0
