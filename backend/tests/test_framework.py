"""Tests for the framework layer: configuration, data-source switch, use-case registry and CLI."""
import json, pytest
from fastapi.testclient import TestClient
from dustorbit import config, simulation as sim, cli
from dustorbit.main import app
from dustorbit.config import CONFIG

c = TestClient(app)


def test_config_env_overrides(tmp_path):
    cfg = config.load(env={"DUSTORBIT_DATA_SOURCE": "local", "DUSTORBIT_DATA_DIR": str(tmp_path)})
    assert cfg["data_source"] == "local" and cfg["local"]["data_dir"] == str(tmp_path)
    with pytest.raises(ValueError):
        config.load(env={"DUSTORBIT_DATA_SOURCE": "cloud"})
    assert config.load("configs/local-offline.json", env={})["data_source"] == "local"


def test_config_endpoint_lists_local_tables():
    r = c.get("/api/config").json()
    names = {f["name"] for f in r["local"]["files"]}
    assert {"locations.csv", "monthly_pm.csv", "monthly_wind.csv", "climate_normals.csv"} <= names
    assert r["local"]["stations"] == 14 and r["local"]["locations"] == 10 and r["data_source"] in ("local", "space")


def test_local_mode_blocks_outbound_satellite_calls():
    before = CONFIG["data_source"]
    try:
        assert c.put("/api/config/data-source", json={"data_source": "local"}).json()["data_source"] == "local"
        for u in ("/api/satellite/status", "/api/satellite/scenes?lat=12.97&lon=77.6", "/api/satellite/series?lat=12.97&lon=77.6"):
            assert c.get(u).status_code == 409
        sched = c.get("/api/satellite/schedule").json()   # simulated schedule always works offline
        assert len(sched) == 12 and all(0 <= m["expected_clear"] <= m["passes"] for m in sched)
        assert c.put("/api/config/data-source", json={"data_source": "orbit"}).status_code == 422
    finally:
        CONFIG["data_source"] = before


def test_register_use_case_runs_through_simulation_and_api():
    key = "roadcut_test"
    stages = [("setup", "Barriers up", 0.0, .3, False), ("cut", "Cutting asphalt", .2, 3.0, False), ("clear", "Clearing", .8, .8, False)]
    sim.register_use_case(key, "Road cutting (test)", stages, 14, lambda floors, sqft, n: 0.05, water_at_tool=True)
    try:
        s = sim.simulate(key)
        assert len(s["days"]) == 14 and s["label"] == "Road cutting (test)"
        assert s["totals"]["raw_kg"] == pytest.approx(s["totals"]["net_kg"] + s["totals"]["stopped_kg"], abs=.002)
        assert c.get(f"/api/simulate?mode={key}").status_code == 200
        assert any(u["key"] == key for u in c.get("/api/use-cases").json())
        with pytest.raises(ValueError):
            sim.register_use_case(key, "dup", stages, 14, lambda *a: 1)
        with pytest.raises(ValueError):
            sim.register_use_case("bad_stages", "bad", [("a", "A", .5, 1, False)], 5, lambda *a: 1)
    finally:
        for d in (sim.MODES, sim.LABELS, sim.EMISSION):
            d.pop(key, None)
        sim.WATER_AT_BIT.discard(key)
    assert c.get(f"/api/simulate?mode={key}").status_code == 422


def test_cli_simulate_and_csv(tmp_path, capsys):
    out = tmp_path / "b.csv"
    cli.main(["simulate", "--mode", "borewell", "--location", "hsr", "--csv", str(out)])
    r = json.loads(capsys.readouterr().out)
    assert r["days"] == 10 and r["totals"]["water_l"] > 0
    assert len(out.read_text(encoding="utf-8").splitlines()) == 11
    with pytest.raises(SystemExit):
        cli.main(["simulate", "--mode", "nope"])


def test_another_city_through_data_dir_only(tmp_path):
    """A city is just a folder: copy the tables, change the areas, point DUSTORBIT_DATA_DIR at it."""
    import os, shutil, subprocess, sys, pathlib
    src = pathlib.Path(config.ROOT) / "datasets"
    for f in ("monthly_pm.csv", "hourly_pm.csv", "monthly_wind.csv", "climate_normals.csv"):
        shutil.copy(src / f, tmp_path / f)
    station = (src / "monthly_pm.csv").read_text(encoding="utf-8").splitlines()[1].rsplit(",", 5)[0].strip('"')
    (tmp_path / "locations.csv").write_text(f'id,name,lat,lon,station\ntest_area,Test Area,1.0,2.0,"{station}"\n', encoding="utf-8")
    env = dict(os.environ, DUSTORBIT_DATA_DIR=str(tmp_path), DUSTORBIT_DATA_SOURCE="local")
    code = "from dustorbit.locations import LOCATIONS; from dustorbit.simulation import simulate; " \
           "l = LOCATIONS[0]; s = simulate('borewell', pm10_month=l['pm10_month']); print(len(LOCATIONS), l['id'], len(s['days']))"
    out = subprocess.run([sys.executable, "-c", code], env=env, cwd=pathlib.Path(config.ROOT) / "backend", capture_output=True, text=True, check=True)
    assert out.stdout.split() == ["1", "test_area", "10"]
