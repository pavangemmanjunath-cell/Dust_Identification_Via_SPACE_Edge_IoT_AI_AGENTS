# Examples

Small, deterministic examples. Run them from the repository root after installing the dependencies. All outputs are **simulated**.

| Example | What it shows | Runtime |
|---|---|---|
| [`quickstart.py`](quickstart.py) | Simulates construction, demolition and borewell drilling and prints PM10 made, share stopped by water, and water used | a few seconds |
| [`add_use_case.py`](add_use_case.py) | Extends the framework with a new activity (road cutting) through `register_use_case()`, then simulates it and prints advice | a few seconds |

```bash
python examples/quickstart.py
python examples/add_use_case.py
```

More: `dustorbit --help` (after `pip install -e .`), and the API at http://localhost:8000/docs once the server runs.
