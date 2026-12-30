"""Tests for the platform layer: health/identity, data extraction and the Edge-IoT sample device."""
import csv, importlib.util, io, json, pathlib, sys
from fastapi.testclient import TestClient
from dustorbit.main import app, VERSION

ROOT = pathlib.Path(__file__).resolve().parents[2]
c = TestClient(app)


def _load(path, name):
    spec = importlib.util.spec_from_file_location(name, ROOT / path)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


def test_health_states_ai_generated_and_disclaimer():
    h = c.get("/api/health").json()
    assert h["status"] == "ok" and h["name"] == "DustOrbit AI" and h["version"] == VERSION
    assert h["ai_generated"] is True and h["work_in_progress"] is True and "simulated" in h["disclaimer"]


def test_site_csv_columns_and_filename():
    r = c.get("/api/export.csv?mode=borewell&location=hsr")
    assert r.status_code == 200 and "dustorbit-borewell.csv" in r.headers["content-disposition"]
    rows = list(csv.reader(io.StringIO(r.text)))
    assert rows[0][:3] == ["date", "stage", "dust_kg"] and len(rows) == 11


def test_street_csv_export():
    r = c.get("/api/export/street.csv?days=3&seed=1&solver=greedy")
    assert r.status_code == 200
    rows = list(csv.DictReader(io.StringIO(r.text)))
    assert len(rows) == 3 and all(len(x["mist_carts"].split("Site ")) == 3 for x in rows)
    assert c.get("/api/export/street.csv?solver=bogus").status_code == 422


def test_readings_round_trip():
    body = dict(device_id="test-device", time="2027-01-01T00:00:00Z", pm10=80, pm25=20, co_ppm=.5, rh=50)
    assert c.post("/api/readings", json=body).status_code == 201
    assert c.get("/api/readings?limit=1").json()[-1]["device_id"] == "test-device"
    assert c.post("/api/readings", json=dict(body, pm10=-1)).status_code == 422


def test_export_datasets_script(tmp_path):
    m = _load("scripts/export_datasets.py", "export_datasets")
    m.main(["--out", str(tmp_path), "--location", "peenya", "--floors", "1"])
    names = {p.name for p in tmp_path.iterdir()}
    assert {"site_build_daily.csv", "site_demolish_daily.csv", "site_borewell_daily.csv", "scenario_summary.csv",
            "street_agents_daily.csv", "locations.csv"} <= names
    s = list(csv.DictReader(open(tmp_path / "scenario_summary.csv", encoding="utf-8")))
    assert [x["mode"] for x in s] == ["build", "demolish", "borewell"]
    for x in s:   # mass balance survives the export
        assert abs(float(x["pm10_made_kg"]) - float(x["pm10_after_control_kg"]) - float(x["pm10_stopped_kg"])) < .002
    assert len(open(tmp_path / "site_build_daily.csv", encoding="utf-8").read().splitlines()) == 366


def test_edge_device_sends_requested_count(monkeypatch, capsys):
    m = _load("edge/edge_agent.py", "edge_agent")
    sent = []
    monkeypatch.setattr(m, "send", lambda url, body, timeout=10: sent.append(body) or json.dumps({"stored": len(sent)}))
    monkeypatch.setattr(m.time, "sleep", lambda s: None)
    m.main(["--count", "3", "--device-id", "unit-test"])
    assert len(sent) == 3 and all(b["device_id"] == "unit-test" and b["pm10"] >= 5 for b in sent)
    assert '"stored": 3' in capsys.readouterr().out
