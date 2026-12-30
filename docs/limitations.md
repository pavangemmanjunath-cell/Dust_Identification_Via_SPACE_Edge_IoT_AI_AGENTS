# Limitations

## Scientific Limitations
- Nothing has been checked against a real building site. Every site-level number is simulated.
- The dustiest site was named on about 67% of simulated days, below the 80% pilot goal.
- No quantum advantage: exact search of 100 plans is instant and gives the same street results.

## Data Limitations
- Background data from one reference city, 2025–2026, aggregated medians; low station wind.
- Emission factors are foreign (US EPA, Californian handbook); local sites may be dustier.
- The borewell release share is an assumption; ten times lower or higher gives 0.2–18 kg instead of 1.8 kg.

## Model Limitations
- The trace agent's plume model has the same form as the simulated world (circularity) and receives perfect wind.
- Sensor error, mist interference, cost weights and stage profiles were set by hand.
- The smoke/dust/fog classifier is rule-based and tuned on synthetic signals; the laser shape signal is untested.
- Edge-camera background subtraction runs on the 3D scene, not real video.

## Generalization Limitations
- QAOA angles learnt on one simulated distribution of problems.
- Five sites, two carts, two sensors only; larger problems untested.
- The 3D scene draws only the three built-in use cases.

## Computational Limitations
- The quantum circuit is simulated on a CPU (state vector of 2¹⁰); it would not scale to city-size problems in simulation.
- Experiments take minutes; live satellite series read remote imagery and can take a minute per site.

## Security / Privacy Considerations
- `/api/readings` and `/api/config/data-source` have no authentication; readings are in memory. Do not expose the server to the internet.
- Real cameras and sensors require consent, privacy protection (face blurring) and local legal review.
- Simulated rankings must never be used to name real households or builders.

## Deployment Limitations
- Single process, no database, no user accounts, no monitoring.
- Esri basemap terms must be checked before commercial use.

## Areas Requiring Further Validation
- Site measurements with a certified PM10 monitor beside low-cost sensors.
- Borewell (truck-mounted rig) PM10 release.
- Live bare-soil series on sites with known start dates.
- Mist efficiency for PM10 under local conditions.
- Any health-related use: requires public-health researchers and ethics approval.
