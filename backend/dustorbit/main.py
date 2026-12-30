import csv, io, os, pathlib, time
from typing import Literal
import httpx
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import Response
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field
from .locations import LOCATIONS, BY_ID
from .config import ROOT
from .simulation import simulate, advice, classify, MODES, LABELS, CLOUDY
from .satellite import scenes, series, search
from .config import CONFIG, SOURCES
from .climate import STATIONS, CITY
from . import agents

NAME = "DustOrbit AI"
FULL_NAME = "DustOrbit AI: Dust Identification via Space, IoT and AI Agents: A Quantum-Optimized Satellite-to-Edge Framework for Construction Dust Monitoring"
VERSION = "0.3.0"
DISCLAIMER = ("AI-generated research prototype, work in progress. Site dust, sensor signals and agent decisions are "
              "simulated, not measured. Not for health, safety, legal or regulatory decisions. Provided 'as is' "
              "without warranty (Apache-2.0, sections 7 and 8).")

app = FastAPI(title=f"{NAME} API", version=VERSION, description=f"{FULL_NAME}. {DISCLAIMER}")
app.add_middleware(CORSMiddleware, allow_origins=["http://localhost:5173"], allow_methods=["*"], allow_headers=["*"])

READINGS: list[dict] = []   # in-memory; use a database for a real pilot


class Signals(BaseModel):
    pm_ratio: float = Field(gt=0, description="PM10 / PM2.5")
    depol: float = Field(ge=0, le=1)
    co_ppm: float = Field(ge=0)
    rh: float = Field(ge=0, le=100)


class Reading(BaseModel):
    device_id: str = Field(max_length=64)
    time: str = Field(max_length=40)
    pm10: float = Field(ge=0)
    pm25: float = Field(ge=0)
    co_ppm: float | None = None
    rh: float | None = None


def _sim(mode, floors, plot_sqft, location, local_factor):
    if mode not in MODES:
        raise HTTPException(422, f"Unknown use case. Choose one of {list(MODES)}")
    if location not in BY_ID:
        raise HTTPException(404, "Unknown location")
    s = simulate(mode, floors, plot_sqft, BY_ID[location]["pm10_month"], local_factor)
    s["advice"] = advice(s)
    return s


@app.get("/api/health")
def health():
    """Liveness check plus the project's identity and disclaimer."""
    return dict(status="ok", name=NAME, full_name=FULL_NAME, version=VERSION, ai_generated=True,
                work_in_progress=True, disclaimer=DISCLAIMER)


@app.get("/api/use-cases")
def use_cases():
    return [dict(key=k, label=LABELS[k], days=v[1], stages=[x[1] for x in v[0]]) for k, v in MODES.items()]


def _config():
    loc = CONFIG["local"]; d = pathlib.Path(loc["data_dir"])
    files = []
    for f in sorted(d.glob("*.csv")):
        with open(f, encoding="utf-8") as h:
            files.append(dict(name=f.name, rows=max(0, sum(1 for _ in h) - 1)))
    try:
        shown = str(d.relative_to(ROOT))
    except ValueError:
        shown = str(d)
    return dict(data_source=CONFIG["data_source"], sources=list(SOURCES), config_file=pathlib.Path(CONFIG["config_file"]).name,
                local=dict(city=loc["city"], role=loc.get("role", ""), data_dir=shown, files=files, stations=len(STATIONS),
                           locations=len(LOCATIONS), map_center=loc["map_center"], map_zoom=loc["map_zoom"], city_pm10_month=CITY),
                space={k: CONFIG["space"][k] for k in ("provider", "stac_url", "collection", "max_cloud", "lookback_days", "series_days")})


class Source(BaseModel):
    data_source: Literal["local", "space"]


@app.get("/api/config")
def get_config():
    """Active configuration: local data tables and the space (satellite) connection settings."""
    return _config()


@app.put("/api/config/data-source")
def set_data_source(s: Source):
    """Switch between 'local' (offline, no outbound calls) and 'space' (live satellite catalogue).
    Runtime only; restart restores the configured value. Protect this route before exposing the server."""
    CONFIG["data_source"] = s.data_source
    return _config()


def _need_space():
    if CONFIG["data_source"] != "space":
        raise HTTPException(409, "Data source is 'local' (offline). Switch to 'space' to call the satellite catalogue.")


@app.get("/api/satellite/schedule")
def sat_schedule():
    """Simulated overpass plan used in local mode: Sentinel-2 revisit about every 5 days, chance of cloud by month."""
    days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
    return [dict(month=m + 1, passes=round(days[m] / 5, 1), cloudy_chance=CLOUDY[m], expected_clear=round(days[m] / 5 * (1 - CLOUDY[m]), 1))
            for m in range(12)]


@app.get("/api/satellite/status")
async def sat_status():
    """Checks that the satellite catalogue answers, using the configured map centre."""
    _need_space()
    lat, lon = CONFIG["local"]["map_center"]
    t0 = time.perf_counter()
    try:
        found = await search(lat, lon, limit=5)
    except httpx.HTTPError as e:
        raise HTTPException(502, "Satellite catalogue could not be reached") from e
    return dict(ok=True, latency_ms=round((time.perf_counter() - t0) * 1000), scenes_found=len(found), provider=CONFIG["space"]["provider"])


@app.get("/api/locations")
def locations():
    return LOCATIONS


@app.get("/api/simulate")
def run(mode: str = "build", floors: int = Query(2, ge=1, le=4), plot_sqft: int = Query(1200, ge=600, le=10000),
        location: str = "whitefield", local_factor: float = Query(1.0, gt=0, le=20)):
    return _sim(mode, floors, plot_sqft, location, local_factor)


@app.get("/api/export.csv")
def export(mode: str = "build", floors: int = Query(2, ge=1, le=4), plot_sqft: int = Query(1200, ge=600, le=10000),
           location: str = "whitefield", local_factor: float = Query(1.0, gt=0, le=20)):
    s = _sim(mode, floors, plot_sqft, location, local_factor)
    f = io.StringIO()
    w = csv.writer(f)
    w.writerow("date,stage,dust_kg,after_mist_kg,sensor_estimate_kg,water_l,pm10_N,pm10_E,pm10_S,pm10_W,wind_ms,wind_from,rain".split(","))
    for d in s["days"]:
        w.writerow([d["date"], s["stages"][d["stage"]]["label"], d["raw"], d["net"], d["est"], d["water"],
                    *d["pm"].values(), d["wind"], d["dir"], int(d["rain"])])
    return Response(f.getvalue(), media_type="text/csv",
                    headers={"Content-Disposition": f"attachment; filename=dustorbit-{mode}.csv"})


@app.post("/api/classify")
def label(s: Signals):
    return classify(s.pm_ratio, s.depol, s.co_ppm, s.rh)


@app.post("/api/readings", status_code=201)
def add_reading(r: Reading):
    """Entry point for real edge devices. Add authentication before exposing it."""
    READINGS.append(r.model_dump())
    del READINGS[:-5000]
    return {"stored": len(READINGS)}


@app.get("/api/readings")
def get_readings(limit: int = Query(100, ge=1, le=1000)):
    return READINGS[-limit:]


@app.get("/api/street")
def street(seed: int = Query(7, ge=0, le=9999), days: int = Query(30, ge=1, le=60), month: int = Query(1, ge=1, le=12),
           solver: Literal["qaoa", "greedy", "exact", "independent"] = "qaoa"):
    """Five building sites on one street, run by the agents."""
    return agents.run(days, seed, month - 1, solver)


@app.get("/api/export/street.csv")
def export_street(seed: int = Query(7, ge=0, le=9999), days: int = Query(30, ge=1, le=60), month: int = Query(1, ge=1, le=12),
                  solver: Literal["qaoa", "greedy", "exact", "independent"] = "exact"):
    """Daily street log as CSV: true vs estimated dust per site and the chosen plan (simulated)."""
    r = agents.run(days, seed, month - 1, solver)
    names = [x["name"].replace(" ", "_") for x in r["sites"]]
    f = io.StringIO()
    w = csv.writer(f)
    w.writerow(["day", *[f"true_kg_{n}" for n in names], *[f"est_kg_{n}" for n in names], "top_site_estimated",
                "top_site_correct", "confidence", "mist_carts", "mobile_sensors", "wind_ms", "wind_from_deg", "stopped_kg", "clashes"])
    for d in r["days"]:
        w.writerow([d["day"] + 1, *d["true"], *d["est"], r["sites"][d["top"]]["name"], int(d["hit"]), d["sure"],
                    " ".join(r["sites"][i]["name"] for i in d["plan"]["carts"]),
                    " ".join(r["sites"][i]["name"] for i in d["plan"]["sensors"]), d["wind"], d["dir"], d["stopped"], d["clash"]])
    return Response(f.getvalue(), media_type="text/csv",
                    headers={"Content-Disposition": f"attachment; filename=dustorbit-street-{solver}-seed{seed}.csv"})


@app.get("/api/satellite/series")
async def sat_series(lat: float = Query(ge=-90, le=90), lon: float = Query(ge=-180, le=180)):
    _need_space()
    try:
        return await series(lat, lon)
    except httpx.HTTPError as e:
        raise HTTPException(502, "Satellite catalogue could not be reached") from e


@app.get("/api/satellite/scenes")
async def sat(lat: float = Query(ge=-90, le=90), lon: float = Query(ge=-180, le=180)):
    _need_space()
    try:
        return await scenes(lat, lon)
    except httpx.HTTPError as e:
        raise HTTPException(502, "Satellite catalogue could not be reached") from e


_dist = os.path.join(os.path.dirname(__file__), "..", "..", "frontend", "dist")
if os.path.isdir(_dist):
    app.mount("/", StaticFiles(directory=_dist, html=True), name="web")
