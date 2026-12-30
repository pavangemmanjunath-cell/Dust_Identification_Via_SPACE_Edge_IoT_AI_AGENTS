# Data Card

| Field | Description |
|---|---|
| **Motivation** | Give the simulation realistic street-level background PM10, wind and rain patterns from real public monitors, so simulated site dust sits on a credible baseline. |
| **Composition** | 4 derived tables (monthly PM by station, hourly PM, monthly wind, climate normals) and an area list; 14 stations, 10 areas, one reference city (Bengaluru). See [datasets/README.md](datasets/README.md). |
| **Collection / generation** | Public CPCB continuous monitors, via the open *India CPCB Air Quality* archive; aggregated by `scripts/build_dataset.py`. No data were collected by this project. |
| **Preprocessing** | Range filter, stuck-sensor filter, PM2.5 ≤ PM10 check; medians by station-month (work hours) and by hour. |
| **Licensing** | ODbL 1.0 (derived air tables), CC BY-SA 4.0 (climate normals), CC BY 4.0 (`locations.csv`). |
| **Limitations** | Background only; medians; low station wind; one city; times assumed local. Not suitable for compliance or health assessment. |
| **Privacy** | Contains no personal data. Station names are public monitor names. Area coordinates are approximate neighbourhood centres. |
| **Maintenance** | Rebuild with `scripts/build_dataset.py`; versioned with the repository. |
| **Intended use** | Simulation background for research and teaching. **Out of scope:** regulatory, legal, medical or exposure assessment. |
| **Simulated outputs** | Everything produced by `dustorbit export` is simulated (AI-generated model output) and labelled as such. |
