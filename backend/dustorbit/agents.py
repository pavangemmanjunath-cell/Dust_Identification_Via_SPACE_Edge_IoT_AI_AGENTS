"""Six small agents that run one street of five building sites, day by day.

They are rule-based programs that observe, propose and act through a shared board; no
language model is needed. `narrator` is an optional hook: pass any function that turns
the day's facts into text (for example one that calls an LLM). It never changes a plan.
"""
from __future__ import annotations
import math
import numpy as np
from . import quantum as qp
from .climate import WIND, WIND_FROM, WIND_SPREAD, CITY
from .simulation import MIST_EFFICIENCY, PULSE_L, HOURLY

SITES = [dict(id=i, name=n, x=x, y=y, floors=f) for i, (n, x, y, f) in enumerate([
    ("Site A", -52, 14, 2), ("Site B", -26, -14, 3), ("Site C", 4, 14, 1), ("Site D", 30, -14, 4), ("Site E", 54, 14, 2)])]
LIGHTS = [dict(id=i, x=x, y=y) for i, (x, y) in enumerate([(-65, -4), (-12, 4), (18, -4), (68, 4)])]
MOBILE = [dict(id=i, x=s["x"] + 9, y=s["y"] * .45) for i, s in enumerate(SITES)]
STAGES = [("digging", .10), ("foundation", .045), ("structure", .025), ("finishing", .035), ("idle", .004)]  # kg PM10/day
HOURS = [h for h, w in enumerate(HOURLY) if w > 0]
WH = np.array([HOURLY[h] for h in HOURS])


def plume(src, rec, u, frm):
    """Ground-level Gaussian plume, ug/m3 per (ug/s); frm = direction the wind comes from."""
    a = math.radians(frm)
    dx, dy = rec["x"] - src["x"], rec["y"] - src["y"]
    wx, wy = -math.sin(a), -math.cos(a)               # x east, y north
    along, cross = dx * wx + dy * wy, -dx * wy + dy * wx
    if along <= 1:
        return 0.0
    sy, sz = 2 + .22 * along, 2 + .16 * along
    return math.exp(-cross ** 2 / (2 * sy ** 2)) / (math.pi * u * sy * sz)


class World:
    """The hidden truth. Agents only see what their devices report."""
    def __init__(self, seed, month=0):
        self.r = np.random.default_rng(seed); r = self.r
        self.month, self.bias = month, np.exp(r.normal(0, .6, 5))
        self.stage, self.left = list(r.integers(0, 4, 5)), list(r.integers(4, 25, 5))

    def next_day(self, day):
        r, m = self.r, self.month
        for i in range(5):
            self.left[i] -= 1
            if self.left[i] <= 0:
                self.stage[i], self.left[i] = (self.stage[i] + 1) % 5, int(r.integers(8, 25))
        base = np.array([STAGES[s][1] * (.7 + .15 * SITES[i]["floors"]) for i, s in enumerate(self.stage)])
        self.q = base * self.bias * np.exp(r.normal(0, .3, 5))
        self.u = np.maximum(.4, WIND[m] * np.exp(r.normal(0, .3, len(HOURS))))
        d0 = r.normal(WIND_FROM[m], WIND_SPREAD[m] / 2)
        self.d = d0 + r.normal(0, 25, len(HOURS))
        self.bg = CITY[m] * math.exp(r.normal(0, .15))
        self.pass_day = day % 5 == 0
        self.clear = self.pass_day and r.random() > .25

    def gain(self, rec):
        """Hourly ug/m3 at a point per kg/day at each site."""
        return np.array([[plume(s, rec, u, d) * w * 1e9 / 3600 for s in SITES] for u, d, w in zip(self.u, self.d, WH)])


class Board:
    def __init__(self): self.log, self.facts = [], {}
    def say(self, agent, text): self.log.append(dict(agent=agent, text=text))


class SatelliteAgent:
    name = "Satellite agent"
    def __init__(self, on=True): self.on, self.known, self.age = on, None, np.zeros(5)
    def act(self, w, b):
        if self.known is None: self.known = list(w.stage)     # permits give the first stage
        self.age += 1
        if self.on and w.clear:
            new = [SITES[i]["name"] for i in range(5) if self.known[i] != w.stage[i]]
            self.known, self.age = list(w.stage), np.zeros(5)
            b.say(self.name, "Clear pass. " + (f"New work stage seen at {', '.join(new)}." if new else "No change on the ground."))
        elif w.pass_day:
            b.say(self.name, "Pass was cloudy or not used. Keeping the last known stages.")
        b.facts["prior"] = np.array([STAGES[s][1] * (.7 + .15 * SITES[i]["floors"]) for i, s in enumerate(self.known)])


class EdgeAgent:
    """Turns raw readings into 'dust above background' and widens the error when mist is near."""
    name = "Edge agent"
    def act(self, w, b, sensors, carts):
        q = w.q.copy()
        for i in carts: q[i] *= 1 - MIST_EFFICIENCY * b.facts["cover"]
        A, y, s = [], [], []
        spots = [(l, False) for l in LIGHTS] + [(MOBILE[j], j in carts) for j in sensors]
        for rec, wet in spots:
            g = w.gain(rec); sd = 8.0 * (4 if wet else 1)     # ASSUMPTION: 8 ug/m3 hourly error, 4x in mist
            bias = 25 if wet else 0                           # droplets read as dust
            A.append(g); y.append(g @ q + w.r.normal(bias, sd, len(g))); s.append(np.full(len(g), math.hypot(sd, bias)))
        b.facts["obs"] = np.concatenate(A), np.concatenate(y), np.concatenate(s)
        wet = [SITES[j]["name"] for j in sensors if j in carts]
        b.say(self.name, f"{len(spots)} sensors reported." + (f" Reading at {wet[0]} marked weak: mist nearby." if wet else ""))


class TraceAgent:
    """Kalman filter on each site's dust multiplier (1 = typical for its stage)."""
    name = "Trace agent"
    def __init__(self): self.m, self.P = np.ones(5), np.eye(5) * .5
    def predict(self, b):
        self.P = self.P + np.eye(5) * .05
        b.facts["est"] = np.maximum(.0005, self.m * b.facts["prior"])
        b.facts["sd"] = np.sqrt(np.diag(self.P)) * b.facts["prior"]
    def update(self, b, carts):
        A, y, s = b.facts["obs"]
        f = np.ones(5)
        for i in carts: f[i] = 1 - MIST_EFFICIENCY * b.facts["cover"]
        H = A * b.facts["prior"] * f
        Pi = np.linalg.inv(self.P) + (H / s[:, None] ** 2).T @ H
        P = np.linalg.inv(Pi)
        self.m = np.clip(P @ (np.linalg.inv(self.P) @ self.m + H.T @ (y / s ** 2)), .02, 12); self.P = P
        e = self.m * b.facts["prior"]
        b.facts["post"], b.facts["post_sd"] = e, np.sqrt(np.diag(P)) * b.facts["prior"]
        k = int(np.argmax(e)); o = np.sort(e)[::-1]
        sure = "high" if o[0] - o[1] > 2 * b.facts["post_sd"][k] else "low"
        b.facts["top"], b.facts["sure"] = k, sure
        b.say(self.name, f"{SITES[k]['name']} is the likely top source, about {e[k] * 1000:.0f} g today, {sure} confidence.")


def compose(b, sat, idle, weights=None):
    """Each agent writes its own terms into one shared cost matrix (lower is better)."""
    w = dict(mist=1.0, water=.15, fair=.12, trace=1.0, stale=.1, conflict=.6, overlap=.4) | (weights or {})
    n, Q, est, sd = 5, np.zeros((10, 10)), b.facts["est"], b.facts["sd"]
    E, U = est / est.max(), sd / sd.max()
    G = b.facts["sight"]                                        # what each mobile spot can see
    C = (G @ G.T) / (np.linalg.norm(G, axis=1)[:, None] * np.linalg.norm(G, axis=1)[None] + 1e-12)
    see = G @ sd; see = see / (see.max() + 1e-12)
    for i in range(n):
        Q[i, i] += -w["mist"] * E[i]                            # mist agent: dust it can stop
        Q[i, i] += w["water"]                                   # water agent: every visit costs
        Q[i, i] += -w["fair"] * min(idle[i], 10) / 10           # fairness: do not forget a site
        Q[n + i, n + i] += -w["trace"] * (U[i] + see[i]) / 2    # trace agent: learn most
        Q[n + i, n + i] += -w["stale"] * min(sat.age[i], 10) / 10  # satellite agent: old picture
        Q[i, n + i] += w["conflict"]                            # edge agent: mist spoils a sensor
        for j in range(i + 1, n):
            Q[n + i, n + j] += w["overlap"] * C[i, j]           # edge agent: do not measure twice
    return Q


class PlannerAgent:
    name = "Quantum planner"
    def __init__(self, solver="qaoa"): self.solver = solver
    def act(self, Q, b, day, seed):
        if self.solver == "qaoa":
            i, pr = qp.qaoa(Q, seed=seed * 1000 + day)
            top = np.argsort(pr)[::-1][:8]; best = qp.exact(Q)
            b.facts["quantum"] = dict(p_best=float(pr[best]), top=[dict(p=float(pr[t]), best=bool(t == best), **qp.plan(int(t))) for t in top])
            b.say(self.name, "Merged every agent's wishes into one cost and sampled 32 plans.")
            return i
        return getattr(qp, self.solver)(Q)


class GuardAgent:
    """Checks the plan and swaps in the classical one when that is better."""
    name = "Guard agent"
    def act(self, i, Q, b):
        e, g = qp.energies(Q), qp.greedy(Q)
        ok = bool(qp.feasible(2, 2)[i])
        use = i if ok and e[i] <= e[g] + 1e-9 else g
        b.facts["fallback"] = use != i
        b.say(self.name, "Quantum plan accepted. It is at least as good as the classical one." if use == i else "Classical plan was better, so it is used instead.")
        return use


class ReportAgent:
    name = "Report agent"
    def act(self, b, p):
        s = lambda v: " and ".join(SITES[i]["name"] for i in v)
        b.say(self.name, f"Mist carts to {s(p['carts'])}. Mobile sensors to {s(p['sensors'])}. Private notice drafted for {SITES[b.facts['top']]['name']}; a person must approve it.")


def run(days=30, seed=1, month=0, solver="qaoa", satellite=True, mobile=True, guard=True, weights=None, narrator=None):
    w, sat, edge, trace = World(seed, month), SatelliteAgent(satellite), EdgeAgent(), TraceAgent()
    planner, grd, rep, idle, out = PlannerAgent(solver), GuardAgent(), ReportAgent(), np.zeros(5), []
    rnd = np.random.default_rng(seed + 999)
    for day in range(days):
        b = Board(); b.facts["cover"] = .75                    # two pulses cover about 3/4 of the work day's dust
        w.next_day(day); sat.act(w, b); trace.predict(b)
        b.facts["sight"] = np.array([w.gain(m).mean(0) for m in MOBILE])   # wind forecast assumed good
        if solver == "random":
            p = dict(carts=sorted(rnd.choice(5, 2, replace=False).tolist()), sensors=sorted(rnd.choice(5, 2, replace=False).tolist()))
        else:
            Q = compose(b, sat, idle, weights)
            i = planner.act(Q, b, day, seed)
            if guard and solver == "qaoa": i = grd.act(i, Q, b)
            p = qp.plan(i)
        if not mobile: p["sensors"] = []
        idle += 1; idle[p["carts"]] = 0
        edge.act(w, b, p["sensors"], p["carts"]); trace.update(b, p["carts"])
        if p["sensors"]: rep.act(b, p)
        stopped = sum(w.q[i] for i in p["carts"]) * MIST_EFFICIENCY * b.facts["cover"]
        rec = dict(day=day, true=w.q.round(4).tolist(), est=b.facts["post"].round(4).tolist(), sd=b.facts["post_sd"].round(4).tolist(),
                   stage=[STAGES[s][0] for s in w.stage], known=[STAGES[s][0] for s in sat.known], plan=p, wind=round(float(w.u.mean()), 1),
                   dir=round(float(np.mean(w.d))) % 360, top=b.facts["top"], sure=b.facts["sure"], hit=bool(b.facts["top"] == int(np.argmax(w.q))),
                   stopped=round(float(stopped), 4), water=4 * PULSE_L, clash=len(set(p["carts"]) & set(p["sensors"])),
                   quantum=b.facts.get("quantum"), fallback=b.facts.get("fallback"), log=b.log)
        if narrator: rec["story"] = narrator(rec)
        out.append(rec)
    return dict(sites=SITES, lights=LIGHTS, mobile=MOBILE, days=out)


def score(r):
    d = r["days"]; t = np.array([x["true"] for x in d]); e = np.array([x["est"] for x in d])
    return dict(top_site_found=float(np.mean([x["hit"] for x in d])), error=float(np.abs(e - t).sum() / t.sum()),
                stopped_share=float(sum(x["stopped"] for x in d) / t.sum()), clashes=float(np.mean([x["clash"] for x in d])))
