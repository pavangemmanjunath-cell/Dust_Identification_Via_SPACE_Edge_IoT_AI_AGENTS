"""Day-by-day dust simulation for one Bengaluru house site.

Everything here is a MODEL, not a measurement. Constants marked ASSUMPTION
must be replaced with field data before any result is used for a decision.
"""
from __future__ import annotations
import math, random
from datetime import date, timedelta
from .climate import RAIN_DAYS, WIND, WIND_FROM, WIND_SPREAD, CITY

KG_PER_SHORT_TON = 907.185
SQFT_PER_ACRE = 43560
# US EPA NEI method, single-family homes: 0.032 short tons PM10 / acre / month
HOME_KG_PER_ACRE_DAY = 0.032 * KG_PER_SHORT_TON / 30.4
# SCAQMD CEQA Handbook (1993) Table A9-9-H: 0.00042 lb PM10 per cubic foot of building.
# ASSUMPTION: plus 30% for debris loading
DEMO_KG_PER_CUFT = 0.00042 * 0.45359 * 1.3
FOOTPRINT = 0.75            # ASSUMPTION: share of plot built on
FLOOR_FT = 10
PLUME_AREA_M2 = 12 * 4      # ASSUMPTION: width x height of air the dust mixes into
MIST_TRIGGER = 15           # ug/m3 above upwind
# CEEW's Gurugram study: 30-40 min of sprinkling cut PM2.5 by about 45-70% for 3-4 hours.
MIST_EFFICIENCY = 0.5       # ASSUMPTION for PM10, near the low end of that range
MIST_HOLD_H = 3             # hours one pulse keeps working
MIST_PULSE_MIN = 35
MIST_LITRES_PER_HOUR = 400  # ASSUMPTION: small misting line
PULSE_L = round(MIST_LITRES_PER_HOUR * MIST_PULSE_MIN / 60)
# Borewell. ASSUMPTIONS: 300 m x 165 mm hole in rock of 2.7 t/m3; share of cuttings that
# leaves as PM10 when drilled dry is not published for truck-mounted rigs, so test 0.1x to 10x.
BORE_DEPTH_M, BORE_DIA_M, ROCK_T_M3, BORE_RELEASE = 300, .165, 2.7, 1e-4
BIT_WATER_EFFICIENCY = 0.6  # ASSUMPTION: water injected into the drilling air
BIT_WATER_L_H = 227         # OSHA 3362: 0.5 to 1 US gallon a minute is enough; upper value

# key, label, first day (fraction), relative dust level, scales with floors
BUILD = [
    ("excavate", "Digging the foundation", 0.000, 4.0, False),
    ("foundation", "Foundation", 0.068, 1.8, False),
    ("structure", "Columns and slabs", 0.178, 0.9, True),
    ("brick", "Brick walls", 0.507, 1.0, True),
    ("plaster", "Plastering", 0.644, 1.1, True),
    ("tiles", "Tile and stone cutting", 0.795, 1.6, True),
    ("finish", "Painting and finishing", 0.904, 0.5, True),
    ("done", "Handover", 0.973, 0.2, False),
]
DEMOLISH = [
    ("prepare", "Nets and preparation", 0.000, 0.2, False),
    ("strip", "Removing doors and windows", 0.111, 0.6, False),
    ("break", "Breaking slabs and walls", 0.278, 3.0, False),
    ("footing", "Breaking the foundation", 0.611, 2.0, False),
    ("load", "Loading debris", 0.744, 2.2, False),
    ("clear", "Clearing the plot", 0.911, 0.8, False),
]
BOREWELL = [
    ("setup", "Rig arrives and sets up", 0.0, 0.3, False),
    ("soil", "Drilling through soil", 0.1, 2.0, False),
    ("rock", "Drilling hard rock", 0.2, 8.0, False),
    ("flush", "Flushing the hole", 0.5, 3.0, False),
    ("casing", "Casing and pump", 0.6, 0.4, False),
    ("tidy", "Removing cuttings", 0.8, 1.2, False),
]
MODES = {"build": (BUILD, 365), "demolish": (DEMOLISH, 90), "borewell": (BOREWELL, 10)}
LABELS = {"build": "Building construction", "demolish": "Building demolition", "borewell": "Borewell drilling (truck-mounted rig)"}


def _build_kg(floors, plot_sqft, n):
    return HOME_KG_PER_ACRE_DAY * plot_sqft / SQFT_PER_ACRE


def _demolish_kg(floors, plot_sqft, n):
    return DEMO_KG_PER_CUFT * plot_sqft * FOOTPRINT * FLOOR_FT * floors / n


def _borewell_kg(floors, plot_sqft, n):
    tonnes = math.pi / 4 * BORE_DIA_M ** 2 * BORE_DEPTH_M * ROCK_T_M3
    return tonnes * 1000 * BORE_RELEASE / n


# mean PM10 kg per day for a whole job: f(floors, plot_sqft, days)
EMISSION = {"build": _build_kg, "demolish": _demolish_kg, "borewell": _borewell_kg}
WATER_AT_BIT = {"borewell"}   # use cases controlled by water at the tool instead of mist pulses


def register_use_case(key, label, stages, days, mean_kg_per_day, water_at_tool=False):
    """Framework extension point: add a dust-producing activity (for example road cutting or quarrying).

    stages: list of (key, label, start_fraction, relative_dust_level, scales_with_floors); first start must be 0.
    mean_kg_per_day: function (floors, plot_sqft, days) -> mean PM10 kg/day; cite or mark it as an ASSUMPTION.
    New use cases run through `simulate`, the API and the CSV export. The 3D scene only draws the built-in three.
    """
    if key in MODES:
        raise ValueError(f"use case {key!r} already exists")
    if not stages or stages[0][2] != 0 or any(b[2] <= a[2] for a, b in zip(stages, stages[1:])):
        raise ValueError("stage start fractions must begin at 0 and increase")
    MODES[key], LABELS[key], EMISSION[key] = (list(stages), int(days)), label, mean_kg_per_day
    if water_at_tool:
        WATER_AT_BIT.add(key)
# ASSUMPTION: chance that a satellite pass is cloudy, by month
CLOUDY = [.2, .15, .2, .4, .6, .85, .9, .9, .8, .65, .5, .3]
# share of the day's dust released in each hour (work 8:00-18:00, lunch at 13:00)
_H = [0]*8 + [.6, 1.1, 1.5, 1.4, 1.0, .3, 1.2, 1.4, 1.0, .5] + [0]*6
HOURLY = [h / sum(_H) for h in _H]
BEARINGS = {"N": 0, "E": 90, "S": 180, "W": 270}


def classify(pm_ratio: float, depol: float, co_ppm: float, rh: float) -> dict:
    """Rule-based event label from four signals; says 'not sure' when they disagree.
    pm_ratio = PM10/PM2.5, depol = laser depolarisation ratio."""
    score = {
        "dust": (pm_ratio > 3) + (depol > .15) + (co_ppm < 1.5) + (rh < 90),
        "smoke": (pm_ratio < 2) + (depol < .1) + 2 * (co_ppm > 3) - (rh > 95),
        "fog or mist": 2 * (rh > 93) + (depol < .1) + (co_ppm < 1.5),
    }
    order = sorted(score, key=score.get, reverse=True)
    margin = score[order[0]] - score[order[1]]
    ok = score[order[0]] >= 3 and margin >= 1
    return dict(label=order[0] if ok else "not sure", score=score)


SIGNATURE = {  # mean pm_ratio, depol, CO, RH. ASSUMPTION: synthetic test signals
    "dust": (5.5, .25, .6, 55), "smoke": (1.3, .04, 6, 60), "fog or mist": (1.8, .03, .6, 98)}


def _event(rng, hour, truth, source):
    m = SIGNATURE[truth]
    r, d, c = (round(x * rng.lognormvariate(0, .35), 2) for x in m[:3])
    rh = round(min(100, max(20, rng.gauss(m[3], 5 if truth != "fog or mist" else 2.5))))
    return dict(h=hour, true=truth, source=source, ratio=max(1, r), depol=d, co=c, rh=rh,
                label=classify(r, d, c, rh)["label"])


def _depth(mode, key, p):
    if mode != "borewell":
        return None
    soil = 25
    return round({"setup": 0, "soil": soil * p, "rock": soil + (BORE_DEPTH_M - soil) * p}.get(key, BORE_DEPTH_M))


def simulate(mode="build", floors=2, plot_sqft=1200, pm10_month=None, local_factor=1.0,
             start=date(2027, 1, 1), seed=7) -> dict:
    if mode not in MODES:
        raise ValueError(f"mode must be one of {list(MODES)}")
    stages, n = MODES[mode]
    pm10_month = pm10_month or CITY
    rng = random.Random(f"{mode}-{seed}")

    def stage_at(i):
        k = max(j for j, s in enumerate(stages) if i >= round(s[2] * n))
        a = round(stages[k][2] * n)
        b = round(stages[k + 1][2] * n) if k + 1 < len(stages) else n
        return k, (i - a + 1) / (b - a)

    base = [stages[stage_at(i)[0]][3] for i in range(n)]
    mean_kg = EMISSION[mode](floors, plot_sqft, n)
    tool = mode in WATER_AT_BIT
    unit = mean_kg * local_factor / (sum(base) / n)

    days = []
    for i in range(n):
        d = start + timedelta(days=i)
        m = d.month - 1
        k, p = stage_at(i)
        s = stages[k]
        rain = rng.random() < RAIN_DAYS[m] / 30
        u = max(.4, rng.lognormvariate(math.log(WIND[m]), .3))
        wdir = rng.gauss(WIND_FROM[m], WIND_SPREAD[m] / 2) % 360
        noise = rng.lognormvariate(0, .35)
        q = unit * s[3] * noise
        if s[4]:
            q *= .6 + .2 * floors           # ASSUMPTION: later stages grow with floors
        if d.weekday() == 6 and not tool:
            q *= .1
        if rain:
            q *= .3
        back = pm10_month[m] * rng.lognormvariate(0, .15) * (.6 if rain else 1)
        hourly, after, mist, covered = [], 0.0, [], []
        for h, w in enumerate(HOURLY):
            c = q * w * 1e9 / 3600 / (u * PLUME_AREA_M2)     # ug/m3 above upwind
            if tool:                            # water at the bit whenever the drill is dusty
                on, eff = c > MIST_TRIGGER, BIT_WATER_EFFICIENCY
                if on:
                    mist.append(h)
            else:                               # short mist pulses that keep working for hours
                if c > MIST_TRIGGER and not rain and (not mist or h >= mist[-1] + MIST_HOLD_H):
                    mist.append(h)
                on, eff = bool(mist) and h < mist[-1] + MIST_HOLD_H, MIST_EFFICIENCY
            if on:
                covered.append(h)
            after += q * w * (1 - eff * on)
            hourly.append(round(c, 1))
        work = q * 1e9 / (10 * 3600) / (u * PLUME_AREA_M2)
        sens = {}
        for b, deg in BEARINGS.items():
            f = max(0, math.cos(math.radians(deg - wdir - 180))) ** 2
            sens[b] = round((back + work * f) * rng.gauss(1, .04), 1)
        est = max(0, work * rng.gauss(1, .2)) * u * PLUME_AREA_M2 * 36000 / 1e9
        ev = []
        if m in (0, 11) and rng.random() < .3:
            ev.append(_event(rng, 6, "fog or mist", "morning fog"))
        if q > unit * .3:
            ev.append(_event(rng, 10, "dust", s[1].lower()))
        if mist:
            ev.append(_event(rng, mist[0], "fog or mist", "our own mist"))
        if rng.random() < .06:
            ev.append(_event(rng, 19, "smoke", "waste burning nearby"))
        sat = None
        if i % 5 == 2:
            sat = "cloudy" if rng.random() < CLOUDY[m] else "clear"
        days.append(dict(date=d.isoformat(), stage=k, p=round(p, 3), raw=round(q, 5),
                         net=round(after, 5), est=round(est, 5), water=len(mist) * (BIT_WATER_L_H if tool else PULSE_L),
                         mist=mist, cover=covered, depth=_depth(mode, s[0], p), hourly=hourly, bg=round(back, 1), pm=sens, wind=round(u, 1),
                         dir=round(wdir), rain=rain, events=ev, sat=sat))
    raw, net = sum(x["raw"] for x in days), sum(x["net"] for x in days)
    water = sum(x["water"] for x in days)
    built = plot_sqft * FOOTPRINT * floors
    return dict(
        mode=mode, label=LABELS[mode], floors=floors, plot_sqft=plot_sqft, days=days,
        stages=[dict(key=s[0], label=s[1]) for s in stages],
        totals=dict(raw_kg=round(raw, 3), net_kg=round(net, 3), stopped_kg=round(raw - net, 3),
                    water_l=water, g_per_1000l=round((raw - net) * 1e6 / max(1, water), 1), kg_per_floor=round(raw / floors, 3),
                    g_per_sqft=round(raw * 1000 / built, 2)),
        note="Simulated. Background PM10, wind and rain days come from real Bengaluru records; site dust comes from published factors and stated assumptions.")


def advice(sim: dict) -> list[str]:
    """Plain suggestions for the site, driven by the simulated stage totals."""
    tot = {}
    for d in sim["days"]:
        tot[d["stage"]] = tot.get(d["stage"], 0) + d["raw"]
    top = sorted(tot, key=tot.get, reverse=True)[:2]
    fix = dict(excavate="wet the soil before digging and cover heaps the same day",
               foundation="cover sand and aggregate, and wash the gate area daily",
               structure="keep green net on all open sides and sweep slabs wet",
               brick="wet bricks before cutting and store cement indoors",
               plaster="sieve sand inside a netted corner", tiles="use only water-fed cutters",
               finish="use sanders with vacuum bags", done="wet-clean, never dry sweep",
               prepare="put up full-height nets first", strip="lower items, never throw them",
               footing="run mist while the breaker works", load="wet debris and cover each truck",
               setup="wet the approach path and mark a no-go ring around the rig",
               soil="start the water at the bit from the first metre",
               rock="never drill dry, and give every worker a fitted respirator, because granite dust holds silica",
               flush="point the blow-out into a covered pit, away from neighbours",
               casing="keep the cuttings heap wet and covered", tidy="load cuttings damp and cover the truck",
               clear="wet the plot and cover bare soil")
    fix["break"] = "aim the mist at the breaker tip and work top floor down"
    return [f"{sim['stages'][k]['label']}, {round(100 * tot[k] / sum(tot.values()))}% "
            f"of the dust: {fix.get(sim['stages'][k]['key'], 'wet the work area and cover loose material')}." for k in top]
