# ProjectForge

A growing public source-available B.Tech project library, with 111 working browser-based mini-projects in release 2. Target: 2,050+ distinct, tested projects. Attendance tools use user-entered or fictional data; they do not enable false check-ins or connect to institutional systems.

## Start locally

Requires Python 3 for serving and Node.js 20+ for tests.

```sh
python3 -m http.server 8000
# Open http://localhost:8000
node --test tests/projects.test.mjs
```

Each project has its own implementation, fixture and README in `projects/`. The catalog is searchable by domain, year and difficulty. These projects teach algorithms in JavaScript and are not full-stack production systems.

## Roadmap

Implemented domains include academic tools, placements, campus life, DSA, OS, AI/ML, web, cloud and DevOps, databases, data science, networking, cybersecurity, IoT and embedded, electronics, mechanical and civil engineering. Native Python, Java, C/C++ and mobile applications remain future batches. Larger future projects will include APIs, databases, Docker, integration tests and deployment instructions. Only implemented and tested projects are counted as ready.

## Contribute

Add a distinct project with a description, runnable implementation, fixture, README and tests; register it in catalog.json. Run the tests before submission. Do not publish private student data or credentials.

## Regenerate catalog

Run `python3 build.py && python3 batch2.py` in that order to regenerate the first two batches. The checked-in sources are ready to run without regeneration.

## License
The repository is public for browsing and learning. A formal reuse license has not been selected.
