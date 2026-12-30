# ProjectForge · Fourth-year major projects

[Live major projects](https://harireddyyella.github.io/projectforge/#majors) · [Applications, model references and evaluation assignments](majors/README.md)

The long-term target is 2,000 distinct live major projects. The existing 111 programs and quizzes are separate learning resources. The [catalog](majors/catalog.json) lists the published projects. CampusGuide, SignalLab, BuildFlow, NewsLens, MotorLab, Slotwise and WattWatch use local datasets. FieldLens and ReviewLab use pretrained models.

## B.Tech practice

[Practice website](https://harireddyyella.github.io/projectforge/) · [Campus Help Desk](lab/) · [Build guide](https://harireddyyella.github.io/projectforge/#lab) · [Standalone source ZIP](https://harireddyyella.github.io/projectforge/campus-help-desk.zip)

The full-stack lab includes a Python HTTP API, SQLite persistence, UI, ticket workflow, CSV export and integration tests. GitHub Pages hosts a browser-local demo with the same workflow. The practice dashboard includes 64 questions across eight subjects, saved questions, resumable sessions and review of mistakes. Progress is private to this browser profile. The 111 older JavaScript exercises live under Programs.

## Start the project

Run `python3 lab/server.py` and open http://127.0.0.1:8080. See [the lab manual](lab/README.md) for the guided assignment, API, exercises and tests.

## Build and test the website

Use Python 3.9+ and Node 22+. From the repository root run the following. The packaging step creates a fresh site directory, so move the previous build elsewhere before rebuilding.

```sh
node --test tests/*.test.mjs
python3 -B -m unittest discover -s lab -v
python3 package_site.py
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```

Visit http://127.0.0.1:8000 for the dashboard. GitHub Actions runs both suites before publishing. The build only packages the listed source files. No local SQLite records go into the source ZIP.

## Program collection



Implemented domains include academic tools, placements, campus life, DSA, OS, AI/ML, web, cloud and DevOps, databases, data science, networking, cybersecurity, IoT and embedded, electronics, mechanical and civil engineering. Native Python, Java, C/C++ and mobile applications remain future batches. Larger future projects will include APIs, databases, Docker, integration tests and deployment instructions. Only implemented and tested projects are counted as ready.

## Contribute

Add a distinct project with a description, runnable implementation, fixture, README and tests; register it in catalog.json. Run the tests before submission. Do not publish private student data or credentials.

## Regenerate catalog

Run `python3 build.py && python3 batch2.py` in that order to regenerate the first two batches. The checked-in sources are ready to run without regeneration.

## License
The repository is public for browsing and learning. A formal reuse license has not been selected.
