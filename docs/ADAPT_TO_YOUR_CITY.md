# Adapt DustOrbit AI to Your City

A city is a **data folder** plus, optionally, a **config file**. No code changes are needed.

## 1. Create the data folder

Copy `datasets/` to a new folder (for example `datasets_lagos/`) and replace the five tables. Column names must stay the same (see [datasets/README.md](../datasets/README.md#schema)).

| File | Minimum content |
|---|---|
| `monthly_pm.csv` | One row per station and month: `Station Name, month, pm10_median, pm10_p90, pm25_median, readings` (work hours 08:00–17:59 recommended) |
| `hourly_pm.csv` | 24 rows: `hour, pm10_median, pm25_median, rh_median, readings` |
| `monthly_wind.csv` | 12 rows: `month, speed_median, dir_from_deg, dir_spread_deg, readings` |
| `climate_normals.csv` | 12 rows: `month, rain_mm, rainy_days, rh_1730_pct, temp_mean_c` |
| `locations.csv` | One row per area: `id, name, lat, lon, station` (`station` must match a `Station Name`) |

### Where to get the data

- If your city is in the open CPCB archive: `python scripts/build_dataset.py --city <City> --out datasets_<city> <parquet files>` builds the first three tables.
- Elsewhere, use any public monitoring network whose licence allows redistribution (for example national agencies or OpenAQ, subject to each provider's terms). Compute the same medians.
- Climate normals: national meteorological service; record the source and licence.
- Cities with a single monitor work, but every area then shares one background; say so in your results.

## 2. Point the framework at it

```bash
# one-off
DUSTORBIT_DATA_DIR=datasets_lagos dustorbit serve          # Windows: set DUSTORBIT_DATA_DIR=datasets_lagos
# or a config file (copy configs/default.json, change local.city, local.data_dir, local.map_center)
DUSTORBIT_CONFIG=configs/lagos.json dustorbit serve
```

Check with `dustorbit config` or the **Space monitoring → Local configuration** tab, which lists the tables and row counts.

## 3. Check the result

```bash
cd backend && python -m pytest -q
dustorbit simulate --mode build --location <your-area-id>
python research/run_experiments.py      # optional, about 7 minutes
```

Some tests assert the reference city's 14 stations and 10 areas; run them with the default data folder, and add your own checks for your folder.

## 4. Things to review for your city

- Cloud chance by month (`CLOUDY` in `simulation.py`) is set for the reference city: change it to match your climate.
- Working days (`Sunday` reduction) and working hours (`_H` profile) may differ.
- Emission factors: replace with local published values where they exist.
- Satellite: Sentinel-2 covers land worldwide; the bare-soil index thresholds may need tuning for your soils.

## 5. Report back

Please open an issue with the *Research question* template, or a pull request, and share:

- the city, data sources and licences, period and number of stations;
- any changes to assumptions (cloud, hours, factors) and why;
- `research/results.json` and your environment (`pip freeze`);
- **results that failed or looked wrong**, not only the ones that worked;
- whether you have any real site measurement to compare with.

Do not share personal data, private addresses, or data you may not redistribute.
