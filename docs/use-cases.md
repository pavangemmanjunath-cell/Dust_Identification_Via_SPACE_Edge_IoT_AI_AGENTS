# Use Cases

Status key: **Implemented** (in code, simulated) · **Conceptual** (design only) · **Proposed** (future work).

## 1. Building construction (Implemented)

**Problem:** a year of digging, concrete, brickwork, plastering, tile cutting and finishing releases dust next to homes.
**User / stakeholder:** researchers, site managers, neighbours, city teams.
**Inputs:** plot size, floors, area (background), emission factor, weather.
**Workflow:** simulate 365 days → mist pulses when dust exceeds 15 µg/m³ over background → stage totals and advice.
**Outputs:** daily and monthly dust made and stopped, water, boundary-sensor readings, CSV.
**Expected value:** shows which stages dominate (digging, tile cutting) and how much water control needs.
**Assumptions:** US EPA average factor; stage shares illustrative.
**Limitations:** not validated; local sites may differ.

## 2. Building demolition (Implemented)

**Problem:** breaking slabs, walls and footings and loading debris produce intense short-term dust.
**Inputs / workflow / outputs:** as above, 90 days; volume-based factor (SCAQMD 1993) + 30% debris.
**Expected value:** quantifies the breaking and loading peaks and the effect of mist.
**Limitations:** factor is old and foreign; debris share assumed.

## 3. Borewell drilling with a truck-mounted rig (Implemented)

**Problem:** a rig drills a 300 m hole through rock in a few days; dry drilling releases fine rock dust that can contain crystalline silica.
**Inputs:** hole depth and diameter, rock density, release share (ASSUMPTION), water at the bit.
**Workflow:** simulate 10 days by stage (set-up, soil, hard rock, flushing, casing, removing cuttings) with depth; water at the bit above threshold.
**Outputs:** dust, water, depth, CSV; sensitivity 0.1×–10×.
**Expected value:** highlights the largest uncertainty and the importance of wet drilling.
**Limitations:** release share unknown; the result is a guess until measured.

## 4. Three-scenario comparison (Implemented)

Construction, demolition and borewell drilling side by side on one timeline (share of job completed), cumulative chart and table.

## 5. Street of five sites with shared equipment (Implemented)

**Problem:** two mist carts and two mobile sensors for five sites; mist spoils nearby sensor readings.
**Workflow:** six agents → one QUBO → QAOA + guard → plan; Kalman trace estimates each site's dust.
**Outputs:** daily plans, estimates vs truth, agents' log, private notice drafts (human approval).
**Limitations:** perfect wind; same plume form as the simulated world.

## 6. Edge-IoT ingest and event labelling (Implemented, prototype)

Real devices post readings; the rule-based classifier labels dust, smoke, fog or "not sure". No authentication or persistence yet.

## 7. Space monitoring: local and live (Implemented, live part unvalidated)

Local configuration (offline, simulated passes) or space connection (Sentinel-2 scenes, bare-soil series).

## 8. Satellite-as-a-Service for cities (Proposed)

City-wide detection of newly opened ground linked to ground sensors and to homes, schools and clinics nearby; offered as a shared service to cities and researchers.

## 9. Dust-exposure research for allergy and respiratory wellbeing (Proposed)

Exposure layers to support public-health studies, with ethics approval and health-research partners. No health claim is made by this software.

## 10. Other activities via the registry (Conceptual)

Road cutting, quarrying, stone cutting, unpaved-road traffic — through `register_use_case()` with cited factors.
