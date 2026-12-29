# ProjectForge

A growing open-source B.Tech project library, with 25 working browser-based mini-projects in this initial release. Target: 2,050+ distinct, tested projects. Attendance tools use user-entered or fictional data; they do not enable false check-ins or connect to institutional systems.

## Start locally

Requires Python 3 for serving and Node.js 20+ for tests.

```sh
python3 -m http.server 8000
# Open http://localhost:8000
node --test tests/projects.test.mjs
```

Each project has its own implementation, fixture and README in `projects/`. The catalog is searchable by domain, year and difficulty. These initial projects teach algorithms in JavaScript and are not full-stack production systems.

## Roadmap

Academic tools, placements and campus life; AI/ML; Python, Java, C/C++; web and mobile; cloud and DevOps; databases; data science; cybersecurity; IoT and embedded; electronics, mechanical and civil engineering. Larger future projects will include APIs, databases, Docker, integration tests and deployment instructions. Only implemented and tested projects are counted as ready.

## Contribute

Add a distinct project with a description, runnable implementation, fixture, README and tests; register it in catalog.json. Run the tests before submission. Do not publish private student data or credentials.
