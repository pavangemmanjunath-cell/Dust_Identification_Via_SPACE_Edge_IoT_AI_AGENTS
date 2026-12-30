"""Areas of the configured city, read from <data_dir>/locations.csv (id, name, lat, lon, station).
Coordinates are approximate centres. `station` is the public monitor used as the area's street
background; it can be several kilometres away."""
import csv, pathlib
from .climate import monthly_pm10
from .config import CONFIG

with open(pathlib.Path(CONFIG["local"]["data_dir"]) / "locations.csv", newline="", encoding="utf-8") as f:
    _A = [(r["id"], r["name"], float(r["lat"]), float(r["lon"]), r["station"]) for r in csv.DictReader(f)]
LOCATIONS = [dict(id=a, name=b, lat=c, lon=d, station=s, pm10_month=monthly_pm10(s)) for a, b, c, d, s in _A]
BY_ID = {l["id"]: l for l in LOCATIONS}
