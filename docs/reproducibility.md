# Reproducibility Guide

## Supported Environment

| Item | Tested |
|---|---|
| OS | Windows 11 (author); Ubuntu and Windows in CI |
| Python | 3.13.5 locally; 3.11 and 3.13 in CI |
| Key packages | numpy 2.1.3, pennylane 0.45.1, fastapi 0.115.5, rasterio 1.5.2 |
| Node.js (web app only) | 24.x locally; 22 in CI |
| Hardware | CPU only; no GPU or quantum hardware needed |

## Installation

```bash
pip install -e ".[test]"        # or: pip install -r backend/requirements.txt
```

## Dependencies

Declared in `pyproject.toml` and `backend/requirements.txt` with lower bounds. For exact replication, record `pip freeze` with your results.

## Dataset Preparation

The reference tables are committed in `datasets/`. To rebuild them from the archive: `pip install pandas pyarrow` and `python scripts/build_dataset.py <parquet files>` (see [datasets/README.md](../datasets/README.md)).

## Configuration

Use `DUSTORBIT_DATA_SOURCE=local` (or `configs/local-offline.json`) for fully offline runs. Experiments never call the satellite catalogue.

## Random Seeds

| Use | Seed(s) |
|---|---|
| Site simulation | `random.Random(f"{mode}-7")` |
| QAOA training problems | streets 1000–1011, subset chosen with `default_rng(1)` |
| QAOA test problems | streets 2000–2011, subset chosen with `default_rng(2)` |
| Street evaluation | 3000–3059 |
| QAOA sampling | `seed * 1000 + day` |
| Bootstrap | `default_rng(0)`, 4,000 resamples |

## Reproduce Core Example

```bash
python examples/quickstart.py
```

Expected: construction 8.14 kg, demolition 3.75 kg, borewell 1.76 kg PM10; water 113,238 / 45,901 / 17,252 L.

## Reproduce Experiments

```bash
python research/run_experiments.py     # overwrites research/results.json and backend/dustorbit/angles.json
```

Runtime about 7 minutes (423 s) on a laptop when nothing else is running; 36 minutes was observed on a busy machine.

## Expected Outputs

`research/results.json` with the values summarised in [research/RESULTS.md](../research/RESULTS.md) (for example QAOA-32 = 0.97, greedy = 0.755, quantum street error = 0.381).

## Evaluation Commands

```bash
cd backend && python -m pytest -q           # 34 tests
dustorbit street --solver qaoa --seed 7
dustorbit export --out my_export
```

## Troubleshooting

- `ModuleNotFoundError: rasterio` → `pip install rasterio` (wheels exist for Windows, macOS, Linux).
- Port 8000 busy → `dustorbit serve --port 8010` and adjust `frontend/vite.config.js` proxy.
- Space page shows HTTP 409 → the server is in local mode; switch on the page or set `DUSTORBIT_DATA_SOURCE=space`.
- No 3D view → enable hardware acceleration / WebGL in the browser.

## Known Sources of Non-Determinism

- Floating-point differences across NumPy/PennyLane versions and CPUs can change learnt angles slightly and therefore QAOA probabilities.
- Live satellite results change as new scenes arrive.
- `date.today()` sets the satellite search window.

## Reproducibility Limitations

The published numbers were produced with the 0.2.0 code in 423 s. On 2026-12-30 they were re-run independently on Windows 11, Python 3.13.5, PennyLane 0.45.1, NumPy 2.1.3: **all 91 result values and the learnt angles were identical**; runtime was 2,190 s on a machine busy with other work. The 0.3.0 refactor kept the model unchanged (site totals verified identical, 34 tests). Exact hardware of the original run is not documented.
