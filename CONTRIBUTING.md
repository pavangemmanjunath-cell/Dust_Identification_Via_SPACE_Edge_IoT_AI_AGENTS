# Contributing

## Welcome

DustOrbit AI is an open, AI-generated research prototype and **ongoing work**. Researchers, students, engineers, city and public-health teams are welcome to refer to it, download it, fork it and extend it, especially from fast-growing cities where construction dust is a daily problem.

## Ways to Contribute

- **Bug fixes** and **tests**
- **Real measurements**: upwind and downwind PM10 at one building site with a certified monitor beside low-cost sensors
- **Borewell dust**: the share of drilled rock that escapes as PM10 from truck-mounted rigs (no published value was found)
- **New cities**: data folders following [docs/ADAPT_TO_YOUR_CITY.md](docs/ADAPT_TO_YOUR_CITY.md), including results that failed
- **New use cases** via `register_use_case()` (road cutting, quarrying, stone cutting, ...)
- **Satellite-as-a-Service**: validate `/api/satellite/series` on sites with known start dates; city-wide change detection
- **Edge IoT**: device authentication, a database, real sensor drivers for `edge/edge_agent.py`
- **Quantum step**: runs on real quantum hardware; problems too large for exact search
- **Benchmarks and independent comparisons**, **reproducibility verification**, **documentation**

## Development Setup

```bash
git clone https://github.com/pavangemmanjunath-cell/Dust_Identification_Via_SPACE_Edge_IoT_AI_AGENTS.git
cd Dust_Identification_Via_SPACE_Edge_IoT_AI_AGENTS
python -m venv .venv && source .venv/bin/activate     # Windows: .venv\Scripts\activate
pip install -e ".[test]"
cd backend && python -m pytest -q
# Web app (optional, Node.js 20.19+)
cd ../frontend && npm ci && npm run dev               # http://localhost:5173, needs the backend on :8000
```

## Forking

Click **Fork** on GitHub, clone your fork, and add the original as `upstream`:
`git remote add upstream https://github.com/pavangemmanjunath-cell/Dust_Identification_Via_SPACE_Edge_IoT_AI_AGENTS.git`.

## Branch Naming

`feature/<description>`, `fix/<description>`, `docs/<description>`, `research/<description>`, `benchmark/<description>`

## Making Changes

- Keep changes small and focused; do not reformat unrelated code.
- Python: follow the existing style (short functions, NumPy, type-light). Keep the simulation deterministic for a given seed.
- **Mark every new number as measured, cited (with source) or ASSUMPTION** in a code comment and in the docs.
- Never add data that names or identifies a private person, house or business.

## Testing

Add or update tests in `backend/tests/` for any behaviour change. All tests must pass: `cd backend && python -m pytest -q`. If you change the web app, run `npm run build` in `frontend`.

## Documentation

New capabilities need documentation: README (if user-facing), the relevant `docs/` page, and `CHANGELOG.md` under *Unreleased*.

## Research Contributions

Explain in the pull request: the research problem; the proposed method; assumptions; evaluation methodology (data, metrics, baselines, seeds); supporting references. Report negative results too.

## Pull Request Process

1. Fork 2. Branch 3. Modify 4. Test 5. Document 6. Submit a PR using the template. A maintainer will review; changes may be requested.

## Data Contributions

**Not accepted:** proprietary datasets; private customer data; confidential company data; personal data without authorization; copyrighted datasets without redistribution rights; camera footage with identifiable people. State the source and license of every dataset.

## Contributor Attribution

Merged contributions are credited in `AUTHORS.md` and release notes by category. Contributing code does not automatically confer authorship on publications; authorship follows the norms of the venue and is agreed explicitly.
