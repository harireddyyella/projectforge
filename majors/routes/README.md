# CampusWay

Plan a shuttle route, close roads and inspect alternative paths and unreachable stops.

## Run

Extract the ZIP. From the directory containing shared.mjs (majors in the repository), run `python3 -m http.server 8080 --bind 127.0.0.1`. Open http://127.0.0.1:8080/routes/ and run `node --test routes/test.mjs` with Node 22. No dependencies or accounts are required. Catalog and download links use the hosted directory structure.

## Build and evaluate

Map named fields in index.html to the analyse function in engine.mjs and render the results in app.mjs. The shared setup function handles plain text CSV imports without headers or quoting up to 100 KB. Valid submissions save input locally in pf.routes.v1. Submit the sample again to overwrite your work.

Use a road ID, two stop names and whole travel minutes per row. Enter separate IDs for parallel roads. Close roads by listing IDs separated by spaces or commas. Stop names are case sensitive. The map accepts 80 stops and 200 two-way roads. The routes are hypothetical, with no traffic feed.

1. Parse the network into an adjacency list. Initialise the starting distance to zero. Settle the unvisited stop with the smallest known distance, relaxing each open connection. Store the preceding stop and road ID whenever a path improves. Trace predecessors back from the destination.
2. Compare results with no closures to the chosen closure set. For every segment on the current path, repeat the search with that segment also removed. This tests sensitivity to a single additional failure. Equal shortest paths may depend on input order.
3. Start with R2 closed. Check that travel increases from 7 to 10 minutes. Open the R1 segment and reroute without it to get 11 minutes. Close R3 as well to isolate Hostel. Reopen everything and export the accessibility table.
4. For your report measure search time versus map size and compare the linear minimum search with a priority queue. Discuss how one-way roads and transfer times change the representation.

Submit your inputs, exported report, tests and an explanation of a case where the model assumptions fail.
