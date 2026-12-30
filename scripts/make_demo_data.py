"""Writes the static demo build's data files from the same code the API uses.
Run after `npm run build:demo`:  python scripts/make_demo_data.py"""
import json, pathlib, sys
root = pathlib.Path(__file__).resolve().parents[1]
sys.path.insert(0, str(root / "backend"))
from dustorbit.simulation import simulate, advice
from dustorbit.locations import LOCATIONS
from dustorbit.climate import CITY
from dustorbit import agents
out = root / "frontend" / "dist-demo" / "data"
out.mkdir(parents=True, exist_ok=True)
w = lambda n, o: (out / n).write_text(json.dumps(o, separators=(",", ":")))
w("locations.json", LOCATIONS)
w("street.json", agents.run(30, 7, 0))
for m in ("build", "demolish", "borewell"):
    for f in (1, 2, 3):
        s = simulate(m, f); s["advice"] = advice(s); s["city_month"] = CITY
        w(f"{m}-{f}.json", s)
