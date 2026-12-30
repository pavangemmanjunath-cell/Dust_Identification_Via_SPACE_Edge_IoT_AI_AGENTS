"""Rebuilds the reference-city tables in datasets/ from the open CPCB archive.

Source: V. Matthew, "India CPCB Air Quality", ODbL 1.0, github.com/Vonter/india-cpcb-aqi
Usage : python scripts/build_dataset.py cpcb-air-quality-2025.parquet cpcb-air-quality-2026.parquet
        python scripts/build_dataset.py --city Mysuru --out datasets_mysuru FILE [FILE ...]
Needs: pip install pandas pyarrow   (see docs/ADAPT_TO_YOUR_CITY.md for other data sources)
"""
import argparse, pathlib
import numpy as np, pandas as pd

OUT = pathlib.Path(__file__).resolve().parents[1] / "datasets"

def load(files, city="Bengaluru"):
    d = pd.concat([pd.read_parquet(f, filters=[("City", "in", [city])]) for f in files])
    if d.empty:
        raise SystemExit(f"No rows for city {city!r} in the given files.")
    d.columns = [c.split(" (")[0] for c in d.columns]
    # The archive labels times as UTC, but sunlight starts near 06:30, so they are treated as local time.
    d["t"] = d["Timestamp"].dt.tz_localize(None)
    return d.sort_values(["Station Name", "t"])

def clean(d):
    n0 = d["PM10"].notna().sum()
    d.loc[~d["PM10"].between(1, 1000), "PM10"] = np.nan
    d.loc[~d["PM2.5"].between(1, 1000), "PM2.5"] = np.nan
    for c in ("PM10", "PM2.5"):            # stuck sensor: same value for 12 hours or more
        run = d.groupby("Station Name")[c].transform(lambda s: (s != s.shift()).cumsum())
        size = d.groupby(["Station Name", run])[c].transform("size")
        d.loc[size >= 48, c] = np.nan
    bad = d["PM2.5"] > d["PM10"]           # fine dust cannot exceed total PM10
    d.loc[bad, ["PM10", "PM2.5"]] = np.nan
    print(f"PM10 readings kept: {d['PM10'].notna().sum()} of {n0}")
    return d

def main(files, city="Bengaluru", out=OUT):
    global OUT
    OUT = pathlib.Path(out); OUT.mkdir(parents=True, exist_ok=True)
    d = clean(load(files, city))
    d["month"], d["hour"] = d.t.dt.month, d.t.dt.hour
    day = d[d.hour.between(8, 17)]
    m = day.groupby(["Station Name", "month"]).agg(
        pm10_median=("PM10", "median"), pm10_p90=("PM10", lambda s: s.quantile(.9)),
        pm25_median=("PM2.5", "median"), readings=("PM10", "count")).round(1).reset_index()
    m.to_csv(OUT / "monthly_pm.csv", index=False)
    d.groupby("hour").agg(pm10_median=("PM10", "median"), pm25_median=("PM2.5", "median"),
                          rh_median=("RH", "median"), readings=("PM10", "count")).round(1).to_csv(OUT / "hourly_pm.csv")
    w = day[day["WS"].between(.1, 20) & day["WD"].between(0, 360)]
    r = np.radians(w["WD"])
    w = w.assign(e=np.sin(r), n=np.cos(r))
    g = w.groupby("month").agg(speed_median=("WS", "median"), e=("e", "mean"), n=("n", "mean"), readings=("WS", "count"))
    g["dir_from_deg"] = (np.degrees(np.arctan2(g.e, g.n)) % 360).round(0)
    R = np.hypot(g.e, g.n).clip(.01, .999)
    g["dir_spread_deg"] = np.degrees(np.sqrt(-2 * np.log(R))).round(0)
    g[["speed_median", "dir_from_deg", "dir_spread_deg", "readings"]].round(2).to_csv(OUT / "monthly_wind.csv")
    return d

if __name__ == "__main__":
    a = argparse.ArgumentParser(description="Build city background tables from the CPCB archive.")
    a.add_argument("files", nargs="+"); a.add_argument("--city", default="Bengaluru"); a.add_argument("--out", default=str(OUT))
    a = a.parse_args()
    main(a.files, a.city, a.out)
