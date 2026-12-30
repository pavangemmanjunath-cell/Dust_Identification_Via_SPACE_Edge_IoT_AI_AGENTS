"""Satellite as a service: finds free Sentinel-2 scenes and turns a small window around a
site into a bare-soil time series. It shows ground work, not dust: pixels are 10-20 m wide."""
import asyncio
from datetime import date, timedelta
import httpx
import numpy as np

from .config import CONFIG

SPACE = CONFIG["space"]                     # public STAC catalogue, no key needed
URL = SPACE["stac_url"]
BANDS = ("blue", "red", "nir", "swir16")


async def search(lat, lon, days=None, max_cloud=None, limit=100):
    end = date.today()
    days, max_cloud = days or SPACE["lookback_days"], max_cloud or SPACE["max_cloud"]
    body = {"collections": [SPACE["collection"]], "limit": limit,
            "intersects": {"type": "Point", "coordinates": [lon, lat]},
            "datetime": f"{end - timedelta(days=days)}T00:00:00Z/{end}T23:59:59Z",
            "query": {"eo:cloud_cover": {"lt": max_cloud}}}
    async with httpx.AsyncClient(timeout=SPACE["timeout_s"]) as c:
        r = await c.post(URL, json=body)
        r.raise_for_status()
    return sorted(r.json().get("features", []), key=lambda f: f["properties"]["datetime"], reverse=True)


async def scenes(lat, lon, limit=6):
    return [dict(id=f["id"], date=f["properties"]["datetime"][:10], cloud=round(f["properties"].get("eo:cloud_cover", 0), 1),
                 thumbnail=f.get("assets", {}).get("thumbnail", {}).get("href")) for f in (await search(lat, lon))[:limit]]


def bare_soil_index(blue, red, nir, swir):
    """BSI in -1..1; higher means more exposed soil."""
    a, b = swir + red, nir + blue
    return (a - b) / np.where(a + b == 0, np.nan, a + b)


def read_window(href, lat, lon, size_m=60, out=6):
    import rasterio
    from rasterio.warp import transform
    from rasterio.windows import from_bounds
    with rasterio.open(href) as s:
        (x,), (y,) = transform("EPSG:4326", s.crs, [lon], [lat])
        h = size_m / 2
        return s.read(1, window=from_bounds(x - h, y - h, x + h, y + h, s.transform), out_shape=(out, out), boundless=True, fill_value=0).astype(float)


def site_index(feature, lat, lon):
    a, p = feature["assets"], feature["properties"]
    off = 0 if p.get("earthsearch:boa_offset_applied", True) else -1000
    scl = read_window(a["scl"]["href"], lat, lon)
    ok = np.isin(scl, (4, 5, 6, 7))                       # vegetation, soil, water, unclassified
    if ok.mean() < .5:
        return None                                       # cloud or shadow over this site
    b = [np.clip(read_window(a[k]["href"], lat, lon) + off, 1, None) for k in BANDS]
    return round(float(np.nanmean(np.where(ok, bare_soil_index(*b), np.nan))), 3)


async def series(lat, lon, days=None, limit=8):
    fs = (await search(lat, lon, days or SPACE["series_days"], 70))[:limit]
    vals = await asyncio.gather(*[asyncio.to_thread(site_index, f, lat, lon) for f in fs], return_exceptions=True)
    pts = [dict(date=f["properties"]["datetime"][:10], bare_soil=v) for f, v in zip(fs, vals) if isinstance(v, float)][::-1]
    jump = pts[-1]["bare_soil"] - pts[0]["bare_soil"] if len(pts) > 1 else 0
    return dict(points=pts, unreadable=sum(isinstance(v, Exception) for v in vals), hidden=sum(v is None for v in vals),
                message="Ground looks newly opened. Check for a new site." if jump > .1 else "No large change in bare soil.")
