"""Smallest useful DustOrbit AI example: simulate the three built-in use cases and compare them.

Run from the repository root:   python examples/quickstart.py
Expected runtime: a few seconds. Output is SIMULATED (AI-generated model), not measured.
"""
import pathlib, sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "backend"))
from dustorbit.simulation import simulate, MODES, LABELS  # noqa: E402
from dustorbit.locations import BY_ID  # noqa: E402

background = BY_ID["whitefield"]["pm10_month"]     # real public-monitor background for one reference area
print(f"{'Use case':40s} {'days':>5s} {'PM10 made':>10s} {'stopped':>8s} {'water L':>9s}")
for mode in MODES:
    t = simulate(mode, floors=2, plot_sqft=1200, pm10_month=background)["totals"]   # fixed seed: deterministic
    print(f"{LABELS[mode]:40s} {MODES[mode][1]:5d} {t['raw_kg']:8.2f}kg {t['stopped_kg'] / t['raw_kg']:7.0%} {t['water_l']:9,d}")
