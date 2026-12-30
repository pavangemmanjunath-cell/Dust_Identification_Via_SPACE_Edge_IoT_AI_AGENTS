import pytest
from fastapi.testclient import TestClient
from dustorbit.main import app
from dustorbit.simulation import simulate, classify, HOURLY, HOME_KG_PER_ACRE_DAY

c = TestClient(app)

def test_lengths():
    assert len(simulate("build")["days"]) == 365
    assert len(simulate("demolish")["days"]) == 90
    assert len(simulate("borewell")["days"]) == 10

def test_hourly_sums_to_one():
    assert sum(HOURLY) == pytest.approx(1)

@pytest.mark.parametrize("mode", ["build", "demolish", "borewell"])
def test_mass_balance(mode):
    s = simulate(mode); t = s["totals"]
    assert t["raw_kg"] == pytest.approx(t["net_kg"] + t["stopped_kg"], abs=.002)
    assert all(0 <= d["net"] <= d["raw"] + 1e-9 for d in s["days"])

def test_no_mist_in_rain():
    assert not any(d["rain"] and d["mist"] for d in simulate()["days"])

def test_build_total_near_epa_factor():
    epa = HOME_KG_PER_ACRE_DAY * 1200 / 43560 * 365
    assert .6 * epa < simulate()["totals"]["raw_kg"] < 1.2 * epa   # Sundays and rain cut it

def test_downwind_sensor_is_highest():
    d = simulate("demolish")["days"][40]
    down = min(d["pm"], key=lambda b: abs((dict(N=0, E=90, S=180, W=270)[b] - d["dir"] - 180 + 180) % 360 - 180))
    assert d["pm"][down] == max(d["pm"].values())

def test_classifier():
    assert classify(5.5, .25, .6, 55)["label"] == "dust"
    assert classify(1.3, .04, 6, 60)["label"] == "smoke"
    assert classify(1.8, .03, .6, 98)["label"] == "fog or mist"
    assert classify(2.5, .12, 2, 80)["label"] == "not sure"

def test_api():
    assert len(c.get("/api/locations").json()) == 10
    assert c.get("/api/simulate?mode=demolish&location=peenya").status_code == 200
    assert c.get("/api/simulate?location=nowhere").status_code == 404
    assert c.get("/api/simulate?floors=99").status_code == 422
    assert c.get("/api/export.csv").text.count("\n") == 366
    assert c.post("/api/readings", json=dict(device_id="a", time="t", pm10=1, pm25=1)).status_code == 201
