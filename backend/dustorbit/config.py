"""Runtime configuration.

Two data sources, chosen in configs/*.json or at runtime through the API:
  local  offline: ground data from the local tables, satellite passes simulated, no outbound calls
  space  as local, plus live Sentinel-2 scenes and bare-soil series from a public STAC catalogue

Environment overrides: DUSTORBIT_CONFIG (path to a JSON file), DUSTORBIT_DATA_SOURCE (local|space),
DUSTORBIT_DATA_DIR (folder holding another city's tables; see docs/ADAPT_TO_YOUR_CITY.md).
"""
from __future__ import annotations
import json, os, pathlib

ROOT = pathlib.Path(__file__).resolve().parents[2]
DEFAULT = ROOT / "configs" / "default.json"
SOURCES = ("local", "space")


def load(path: str | os.PathLike | None = None, env=os.environ) -> dict:
    p = pathlib.Path(path or env.get("DUSTORBIT_CONFIG") or DEFAULT)
    if not p.is_absolute():
        p = (ROOT / p).resolve()
    cfg = json.loads(p.read_text(encoding="utf-8"))
    cfg.pop("_comment", None)
    d = pathlib.Path(env.get("DUSTORBIT_DATA_DIR") or cfg["local"]["data_dir"])
    cfg["local"]["data_dir"] = str(d if d.is_absolute() else (ROOT / d).resolve())
    cfg["data_source"] = env.get("DUSTORBIT_DATA_SOURCE") or cfg.get("data_source", "space")
    if cfg["data_source"] not in SOURCES:
        raise ValueError(f"data_source must be one of {SOURCES}, not {cfg['data_source']!r}")
    cfg["config_file"] = str(p)
    return cfg


CONFIG = load()
