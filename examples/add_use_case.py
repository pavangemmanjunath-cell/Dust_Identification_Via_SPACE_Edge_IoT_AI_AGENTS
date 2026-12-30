"""Extend the framework with a new dust-producing activity: a 14-day road-cutting job.

Run from the repository root:   python examples/add_use_case.py
The emission factor below is an ILLUSTRATIVE ASSUMPTION, not a cited value. Replace it with a
published factor or a field measurement before drawing any conclusion.
"""
import pathlib, sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "backend"))
from dustorbit.simulation import register_use_case, simulate, advice  # noqa: E402

register_use_case(
    key="roadcut",
    label="Road cutting and trenching",
    stages=[  # key, label, start (fraction of job), relative dust level, grows with floors?
        ("barriers", "Barriers and signage", 0.00, 0.3, False),
        ("cut", "Saw-cutting asphalt", 0.15, 3.0, False),
        ("trench", "Digging the trench", 0.40, 2.0, False),
        ("refill", "Refilling and compaction", 0.75, 1.2, False),
    ],
    days=14,
    mean_kg_per_day=lambda floors, plot_sqft, days: 0.08,   # ASSUMPTION
    water_at_tool=True,                                     # water-fed saw
)
s = simulate("roadcut")
print(s["label"], s["totals"])
for tip in advice(s):
    print("-", tip)
