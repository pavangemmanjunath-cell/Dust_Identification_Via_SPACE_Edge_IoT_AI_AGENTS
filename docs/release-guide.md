# Release Guide

## Before Release

- [ ] Tests pass locally and in CI (`cd backend && python -m pytest -q`)
- [ ] Front end builds (`cd frontend && npm run build`) and `frontend/dist` is updated
- [ ] Documentation and CHANGELOG updated
- [ ] Version consistent in `pyproject.toml`, `backend/dustorbit/__init__.py`, `backend/dustorbit/main.py`, `frontend/package.json`, `frontend/src/util.js`, `CITATION.cff`
- [ ] `CITATION.cff` valid (for example with `cffconvert --validate` in a separate virtual environment)
- [ ] Secrets scan clean; no private data
- [ ] License files and NOTICE correct
- [ ] Examples run (`python examples/quickstart.py`, `python examples/add_use_case.py`)
- [ ] Links verified

## Versioning

Semantic Versioning `MAJOR.MINOR.PATCH`, tags with lowercase `v`: `v0.3.0`, `v0.3.1`, `v1.0.0`.
MAJOR: backward-incompatible changes. MINOR: new backward-compatible functionality. PATCH: backward-compatible fixes. While the version is 0.x, minor versions may include breaking changes and must say so in the CHANGELOG.

Avoid inconsistent tags such as `V_1.1`, `Version_1`, `release_new`.

## GitHub Release

```bash
git tag -a v0.3.0 -m "DustOrbit AI v0.3.0"
git push origin v0.3.0
```

Then create the release on GitHub from the tag, pasting the release notes.

## Zenodo

If Zenodo integration is enabled (Zenodo → GitHub → enable this repository): GitHub Release → Zenodo ingest → archived software version → version DOI. Zenodo reads `CITATION.cff` (no `.zenodo.json` is kept, to avoid conflicting metadata). Do not upload the same release manually.

## Post-Release

After Zenodo creates a DOI: verify the Zenodo record; add the real DOI badge and `doi:` to README and CITATION.cff in the next commit; set `date-released`; record the release in CHANGELOG. Never modify an archived release to make history look cleaner; publish a new version instead.
