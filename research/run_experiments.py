"""Reproduces every number in research/RESULTS.md. Run: python research/run_experiments.py"""
import json, pathlib, sys, time
import numpy as np
ROOT = pathlib.Path(__file__).resolve().parents[1]; sys.path.insert(0, str(ROOT / "backend"))
from dustorbit import quantum as qp, agents as ag, simulation as sim

def problems(seeds, days=20):
    out, keep = [], ag.compose
    def spy(*a, **k):
        q = keep(*a, **k); out.append(q); return q
    ag.compose = spy
    try:
        for s in seeds: ag.run(days, s, month=s % 12, solver="exact")
    finally: ag.compose = keep
    return out

def ci(a):
    a = np.asarray(a, float); r = np.random.default_rng(0)
    b = a[r.integers(0, len(a), (4000, len(a)))].mean(1)
    return [round(float(v), 4) for v in (a.mean(), np.quantile(b, .025), np.quantile(b, .975))]

t0 = time.time(); res = {}
tr = problems(range(1000, 1012)); tr = [tr[i] for i in np.random.default_rng(1).choice(len(tr), 14, replace=False)]
te = problems(range(2000, 2012)); te = [te[i] for i in np.random.default_rng(2).choice(len(te), 200, replace=False)]
f = qp.feasible(2, 2); angles = {}
res["depth"] = []
for p in (1, 2, 3):
    a, _ = min((qp.train(tr, p, 70, s) for s in range(2)), key=lambda x: x[1][-1]); angles[p] = a
    P, R = [], []
    for Q in te:
        e = qp.energies(Q); pr = qp.probabilities(Q, a); P.append(pr[qp.exact(Q)])
        R.append((e[f].max() - pr @ e) / np.ptp(e[f]))
    res["depth"].append(dict(p=p, p_best=ci(P), quality=ci(R)))
U = [(qp.energies(Q)[f].max() - qp.energies(Q)[f].mean()) / np.ptp(qp.energies(Q)[f]) for Q in te]
res["uniform"] = dict(p_best=round(1 / int(f.sum()), 4), quality=ci(U), plans=int(f.sum()))
(ROOT / "backend/dustorbit/angles.json").write_text(json.dumps(angles[3].round(5).tolist())); qp.ANGLES = angles[3]
def hit(fn): return ci([abs(qp.energies(Q)[fn(Q, k)] - qp.energies(Q)[qp.exact(Q)]) < 1e-9 for k, Q in enumerate(te)])
res["solver"] = dict(qaoa_32=hit(lambda Q, k: qp.qaoa(Q, 32, k)[0]), random_32=hit(lambda Q, k: qp.random_shots(Q, 32, k)),
                     qaoa_8=hit(lambda Q, k: qp.qaoa(Q, 8, k)[0]), random_8=hit(lambda Q, k: qp.random_shots(Q, 8, k)),
                     greedy=hit(lambda Q, k: qp.greedy(Q)), independent=hit(lambda Q, k: qp.independent(Q)))
seeds = range(3000, 3060); runs = {}
for name, kw in dict(random=dict(solver="random"), independent=dict(solver="independent"), greedy=dict(solver="greedy"), exact=dict(solver="exact"),
                     quantum=dict(solver="qaoa"), no_satellite=dict(solver="exact", satellite=False), no_mobile=dict(solver="exact", mobile=False)).items():
    runs[name] = [ag.score(ag.run(30, s, month=s % 12, **kw)) for s in seeds]
res["street"] = {k: {m: ci([x[m] for x in v]) for m in v[0]} for k, v in runs.items()}
pair = lambda a, b, m: ci([x[m] - y[m] for x, y in zip(runs[a], runs[b])])
res["paired"] = {f"{a} - {b}: {m}": pair(a, b, m) for a, b, m in [("quantum", "independent", "clashes"), ("quantum", "independent", "error"), ("quantum", "independent", "stopped_share"),
    ("quantum", "greedy", "error"), ("quantum", "exact", "error"), ("exact", "no_satellite", "top_site_found"), ("exact", "no_satellite", "error"), ("exact", "no_mobile", "top_site_found")]}
res["borewell"] = []
for k in (.1, 1, 10):
    t = sim.simulate("borewell", local_factor=k)["totals"]; res["borewell"].append(dict(factor=k, **{x: t[x] for x in ("raw_kg", "net_kg", "water_l")}))
res["sites"] = {m: sim.simulate(m)["totals"] for m in sim.MODES}
res["setup"] = dict(train=len(tr), test=len(te), streets=len(seeds), days=30, seconds=round(time.time() - t0))
(ROOT / "research/results.json").write_text(json.dumps(res, indent=1)); print(json.dumps(res, indent=0))
