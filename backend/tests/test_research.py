import numpy as np, pytest
from dustorbit import quantum as qp, agents as ag, satellite as st
from dustorbit.climate import CITY, STATIONS

Q = np.triu(np.random.default_rng(0).normal(size=(10, 10)))

def test_real_background_tables():
    assert len(STATIONS) == 14 and all(20 < v < 150 for v in CITY) and CITY[0] > CITY[6]

def test_ising_matches_qubo():
    h, J = qp._ising(Q); z = 1 - 2 * qp.BITS
    assert np.ptp(z @ h + np.einsum("bi,ij,bj->b", z, J, z) - qp.energies(Q)) < 1e-9

def test_circuit_never_breaks_the_limits():
    pr = qp.probabilities(Q, qp.ANGLES)
    assert pr[qp.feasible(2, 2)].sum() == pytest.approx(1)

@pytest.mark.parametrize("f", [qp.exact, qp.greedy, qp.independent, qp.random_shots, lambda q: qp.qaoa(q)[0]])
def test_solvers_give_valid_plans(f):
    i = f(Q); assert qp.feasible(2, 2)[i] and qp.energies(Q)[i] >= qp.energies(Q)[qp.exact(Q)] - 1e-9

def test_plume_only_downwind():
    a, e, w = dict(x=0, y=0), dict(x=20, y=0), dict(x=-20, y=0)
    assert ag.plume(a, w, 1, 90) > 0 and ag.plume(a, e, 1, 90) == 0     # east wind blows west

def test_guard_never_worse_than_greedy():
    b = ag.Board(); g = qp.greedy(Q); worst = int(np.argmax(np.where(qp.feasible(2, 2), qp.energies(Q), -9e9)))
    assert ag.GuardAgent().act(worst, Q, b) == g and b.facts["fallback"]

def test_street_run_repeats():
    a, b = ag.run(5, 1), ag.run(5, 1)
    assert a == b and all(len(d["plan"]["carts"]) == 2 for d in a["days"])

def test_bare_soil_from_geotiff(tmp_path):
    import rasterio
    from rasterio.transform import from_origin
    f = dict(properties={}, assets={})
    for k, v in dict(blue=1000, red=2500, nir=2800, swir16=3800, scl=5).items():
        p = tmp_path / f"{k}.tif"
        with rasterio.open(p, "w", driver="GTiff", width=50, height=50, count=1, dtype="uint16", crs="EPSG:32643",
                           transform=from_origin(780000, 1435000, 10, 10)) as d: d.write(np.full((1, 50, 50), v, "uint16"))
        f["assets"][k] = dict(href=str(p))
    from rasterio.warp import transform
    (lon,), (lat,) = transform("EPSG:32643", "EPSG:4326", [780250], [1434750])
    assert st.site_index(f, lat, lon) == pytest.approx((6300 - 3800) / (6300 + 3800), abs=.001)
