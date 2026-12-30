"""Extract every simulated dataset to CSV. Thin wrapper around dustorbit.export (see its docstring).

    python scripts/export_datasets.py [--out FOLDER] [--location ID] [--floors N] [--seed N]
"""
import pathlib, sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "backend"))
from dustorbit.export import main  # noqa: E402

if __name__ == "__main__":
    main()
