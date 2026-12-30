"""Command-line interface for the DustOrbit AI framework.

    dustorbit serve [--host 127.0.0.1] [--port 8000]     web app + API
    dustorbit simulate --mode borewell [--floors 2] [--location hsr] [--csv out.csv]
    dustorbit street [--days 30] [--seed 7] [--solver exact|greedy|qaoa|independent]
    dustorbit export [--out folder]                      all simulated datasets as CSV
    dustorbit use-cases | config

Equivalent without installing: `python -m dustorbit ...` from the backend folder.
All dust outputs are AI-generated SIMULATIONS, not measurements.
"""
from __future__ import annotations
import argparse, csv, json, sys


def _simulate(a):
    from .simulation import simulate, advice, MODES
    from .locations import BY_ID
    if a.mode not in MODES:
        sys.exit(f"unknown use case {a.mode!r}; choose from {list(MODES)}")
    if a.location not in BY_ID:
        sys.exit(f"unknown location {a.location!r}; choose from {sorted(BY_ID)}")
    s = simulate(a.mode, a.floors, a.plot_sqft, BY_ID[a.location]["pm10_month"])
    if a.csv:
        with open(a.csv, "w", newline="", encoding="utf-8") as f:
            w = csv.writer(f)
            w.writerow(["date", "stage", "pm10_made_kg", "pm10_after_control_kg", "water_l"])
            w.writerows([d["date"], s["stages"][d["stage"]]["label"], d["raw"], d["net"], d["water"]] for d in s["days"])
    print(json.dumps(dict(use_case=s["label"], days=len(s["days"]), location=a.location, totals=s["totals"], advice=advice(s),
                          note="Simulated, not measured."), indent=2))


def _street(a):
    from . import agents
    r = agents.run(a.days, a.seed, a.month - 1, a.solver)
    print(json.dumps(dict(solver=a.solver, days=a.days, seed=a.seed, score=agents.score(r), note="Simulated street."), indent=2))


def _serve(a):
    import uvicorn
    uvicorn.run("dustorbit.main:app", host=a.host, port=a.port)


def _use_cases(a):
    from .simulation import MODES, LABELS
    for k, (stages, days) in MODES.items():
        print(f"{k:10s} {LABELS[k]} ({days} days): " + ", ".join(s[1] for s in stages))


def _config(a):
    from .main import get_config
    print(json.dumps(get_config(), indent=2))


def main(argv=None):
    p = argparse.ArgumentParser(prog="dustorbit", description="DustOrbit AI: agentic space-to-edge IoT framework for construction dust (AI-generated research prototype).")
    sub = p.add_subparsers(dest="cmd", required=True)
    s = sub.add_parser("serve", help="run the web app and API"); s.add_argument("--host", default="127.0.0.1"); s.add_argument("--port", type=int, default=8000); s.set_defaults(f=_serve)
    s = sub.add_parser("simulate", help="simulate one site and print totals")
    s.add_argument("--mode", default="build"); s.add_argument("--floors", type=int, default=2, choices=[1, 2, 3, 4])
    s.add_argument("--plot-sqft", type=int, default=1200); s.add_argument("--location", default="whitefield"); s.add_argument("--csv"); s.set_defaults(f=_simulate)
    s = sub.add_parser("street", help="run the five-site street with the agents")
    s.add_argument("--days", type=int, default=30); s.add_argument("--seed", type=int, default=7); s.add_argument("--month", type=int, default=1, choices=range(1, 13))
    s.add_argument("--solver", default="exact", choices=["qaoa", "greedy", "exact", "independent", "random"]); s.set_defaults(f=_street)
    s = sub.add_parser("export", help="write all simulated datasets as CSV"); s.add_argument("rest", nargs=argparse.REMAINDER); s.set_defaults(f=lambda a: __import__("dustorbit.export", fromlist=["main"]).main(a.rest))
    sub.add_parser("use-cases", help="list registered use cases").set_defaults(f=_use_cases)
    sub.add_parser("config", help="show the active configuration").set_defaults(f=_config)
    a = p.parse_args(argv)
    a.f(a)


if __name__ == "__main__":
    main()
