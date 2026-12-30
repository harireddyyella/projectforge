# BuildFlow · DevOps engineering

Simulate a CI pipeline, identify its critical path and compare completion times under different runner limits.

## Run locally

Unzip the download and open a terminal in the folder containing shared.mjs. In the full repository use the majors directory. Run `python3 -m http.server 8080 --bind 127.0.0.1` and visit http://127.0.0.1:8080/buildflow/. Run `node --test buildflow/test.mjs` with Node 22. No external package or account is needed. The catalog and ZIP links point to the hosted folder structure.

## Build and verify

Start with buildflow/index.html for input names. Implement analyse in engine.mjs and compare against test.mjs. Connect it to app.mjs with setup in shared.mjs. Successful submissions save inputs in this browser under pf.buildflow.v1. Load the sample and submit to replace your previous settings. An imported file replaces the text field and is limited to 100 KB. Use plain text without a header or CSV quoting.

Model each job as a node with a positive whole duration up to 1440 minutes. Use up to 100 rows. Each row contains an ID, duration and space-separated parent IDs. A dash denotes a root. The simulation assumes non-preemptive jobs and identical runners.

1. Build the graph and check missing prerequisites. A depth-first traversal detects cycles and caches the longest downstream duration from each node.
2. Start with all runners available at minute zero. Choose ready jobs in file order or by descending remaining path length. Advance to the next finish time when no further work can start. A simulated failure consumes the full duration and propagates a blocked status through descendants.
3. Check that the sample takes 27 minutes sequentially and 19 with six runners. Fail compile. Test, package and publish should be blocked while docs still runs. Export the timeline and check for overlapping jobs on a runner.
4. In your report distinguish the unlimited-capacity lower bound from a feasible schedule. Compare greedy ordering to an exhaustive optimum on small graphs. Include utilisation and the effect of task granularity.

The simulator does not execute commands or connect to a live CI account.

## Student project

Benchmark each priority strategy with one to six runners. Find the first capacity where more runners no longer shorten this pipeline. Fail the test job and inspect which jobs can still run.

Submit the source, test results, input files, exported results and an explanation of one failure case. Use fictional examples or data you are permitted to process.
