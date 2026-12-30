# Results

Made by `python research/run_experiments.py`, which takes about 7 minutes. All results are simulated. Brackets show 95% bootstrap intervals.

## 1. Does the quantum circuit find good plans?

14 training problems, 200 separate test problems, 100 allowed plans each.

| Circuit depth | Chance of the best plan in one sample |
|---|---|
| Pure chance | 1.0% |
| 1 | 7.3% (7.1 to 7.6) |
| 2 | 9.1% (8.7 to 9.4) |
| 3 | 16.2% (15.2 to 17.2) |

| Method | Finds the best plan |
|---|---|
| QAOA depth 3, 32 samples | 97.0% (94.5 to 99.0) |
| QAOA depth 3, 8 samples | 68.5% (62.0 to 75.0) |
| Step-by-step classical (greedy) | 75.5% (69.5 to 81.5) |
| Random allowed plans, 32 samples | 22.5% (17.0 to 28.5) |
| Agents that do not negotiate | 21.5% (16.0 to 27.0) |

**No quantum advantage is claimed.** The circuit runs on a simulator, and checking all 100 plans directly is instant.

## 2. Does negotiation help on the street?

60 streets, 30 days each, spread over all 12 months.

| Setup | Dust estimate error | Dustiest site named | Dust stopped | Clashes a day |
|---|---|---|---|---|
| Quantum agents | 38.1% | 66.6% | 21.9% | 0.15 |
| Exact classical answer | 38.1% | 66.6% | 21.9% | 0.14 |
| Greedy | 38.5% | 67.4% | 21.6% | 0.25 |
| Agents that do not negotiate | 44.5% | 63.4% | 23.1% | 1.20 |
| Random plans | 40.0% | 65.0% | 14.9% | 0.78 |
| Exact, no satellite | 41.1% | 66.4% | 22.0% | 0.10 |
| Exact, no mobile sensors | 42.1% | 62.2% | 21.4% | 0.00 |

A clash is a mobile sensor placed where mist spoils its reading.

Same-street differences:

| Comparison | Difference |
|---|---|
| quantum - independent: clashes | -1.049 (-1.123 to -0.976) |
| quantum - independent: error | -0.064 (-0.082 to -0.046) |
| quantum - independent: stopped_share | -0.012 (-0.017 to -0.008) |
| quantum - greedy: error | -0.004 (-0.009 to +0.001) |
| quantum - exact: error | -0.000 (-0.002 to +0.001) |
| exact - no_satellite: top_site_found | +0.002 (-0.026 to +0.028) |
| exact - no_satellite: error | -0.030 (-0.045 to -0.016) |
| exact - no_mobile: top_site_found | +0.044 (+0.001 to +0.088) |

**What this means**

- Negotiating agents had fewer clashes and a lower estimate error than agents that choose alone. The price was slightly less dust stopped.
- Quantum, exact and greedy planning gave nearly the same street results. The gain comes from negotiating, not from quantum computing.
- Satellite passes lowered the estimate error, but did not clearly improve naming the dustiest site.
- The dustiest site was named on about 67% of days. **This misses the 80% pilot goal.** More fixed sensors are the first thing to test.

## 3. One 30 x 40 ft site

| Use case | PM10 made | Stopped by water | Water |
|---|---|---|---|
| Build 2 floors, 1 year | 8.1 kg | 2.9 kg | 113,238 L |
| Demolish 2 floors, 3 months | 3.8 kg | 1.7 kg | 45,901 L |
| Borewell 300 m, 10 days | 1.8 kg | 1.0 kg | 17,252 L |

The borewell figure depends on a guess. If the true release is 10 times lower or higher, dust is 0.2 kg or 18 kg.

## Limits

- The agents' plume model has the same form as the simulated world, and they get perfect wind. Real streets will be harder.
- Sensor error, mist interference and cost weights were chosen by hand.
- Nothing has been checked against a real building site.
