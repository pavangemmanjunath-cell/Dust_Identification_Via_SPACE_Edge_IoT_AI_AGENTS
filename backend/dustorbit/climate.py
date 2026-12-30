"""Background PM10, wind and climate tables of the configured city (default: Bengaluru reference
tables, see datasets/README.md)."""
import csv, math, pathlib
from .config import CONFIG

DATA = pathlib.Path(CONFIG["local"]["data_dir"])

def _rows(name):
    with open(DATA / name, newline="", encoding="utf-8") as f:
        return list(csv.DictReader(f))

def _f(v):
    return float(v) if v not in ("", None) else math.nan

RAIN_DAYS = [_f(r["rainy_days"]) for r in _rows("climate_normals.csv")]
_w = _rows("monthly_wind.csv")
WIND = [_f(r["speed_median"]) for r in _w]
WIND_FROM = [_f(r["dir_from_deg"]) for r in _w]
WIND_SPREAD = [_f(r["dir_spread_deg"]) for r in _w]

STATIONS: dict[str, list[float]] = {}
for r in _rows("monthly_pm.csv"):
    STATIONS.setdefault(r["Station Name"], [math.nan] * 12)[int(r["month"]) - 1] = _f(r["pm10_median"])

def _median(v):
    v = sorted(x for x in v if not math.isnan(x))
    n = len(v)
    return (v[n // 2] + v[(n - 1) // 2]) / 2

CITY = [round(_median([s[m] for s in STATIONS.values()]), 1) for m in range(12)]

def monthly_pm10(station=None):
    s = STATIONS.get(station, CITY)
    return [c if math.isnan(v) else v for v, c in zip(s, CITY)]
