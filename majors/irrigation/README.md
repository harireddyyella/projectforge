# AquaShift

Schedule irrigation across zones with limited water and pump time. This simulator uses fictional sensor readings and a uniform root layer. It does not control real valves or model runoff, evaporation or soil type.

## Run locally

From the directory containing shared.mjs, run `python3 -m http.server 8080 --bind 127.0.0.1` and visit http://127.0.0.1:8080/irrigation/ in your browser. Run `node --test irrigation/test.mjs` with Node 22 in that directory.

## Data

Zone, area (m²), moisture (%), root depth (mm), efficiency (%). Use plain CSV under 100 KB without headers or quoted fields. Only zones below the trigger after rain receive water. The driest goes first. Move the time slider to follow the plan. One example row is `North,100,17,200,85`. Edit the built-in sample, run the analysis and export the CSV. Successful runs save inputs locally. Load sample and run again to replace saved data.

## Implementation

Read engine.mjs for validation and calculation, then app.mjs for rendering and export. shared.mjs binds the form to both modules.

Compute the moisture increase as 100 × rain / depth in percentage points, capped at saturation. For eligible zones multiply the remaining target fraction by depth and area, then divide by efficiency as a fraction. One mm over one square metre equals one litre. Allocate in ascending moisture order until the tank or runtime runs out. Derive valve durations from litres divided by flow.

## Experiment

Compare 0 and 10 mm of rain. Record which zones lose priority and how many litres remain unmet. Change the scheduler to share water proportionally and compare the smallest allocation. Add a regression test in test.mjs and include both CSV exports in your report.
