# Campus Help Desk

A student can report a broken classroom projector and follow its repair. A support team can assign, resolve and reopen tickets. Use the same workspace to practise both roles. This teaching app has no user accounts or authorization. Use fictional data and run the server on your own computer.

## Run

Extract the ZIP. In a terminal, open the folder containing this file and run the following with Python 3.9 or later. Everything uses the Python standard library.

```sh
python3 server.py
```

Visit http://127.0.0.1:8080 in your browser. Use Ctrl+C to stop. On Windows substitute `py` for `python3`. If port 8080 is busy, use `PORT=8081 python3 server.py` on macOS or Linux. Run the server to load the UI, since opening the HTML file directly does not start the API.

## Architecture

```text
web/index.html + desk.css
         |
      desk.mjs ── GET or POST /api/tickets ── server.py
         |                                       |
  browser-only mode                         SQLite database
  model.mjs + localStorage                 tickets 1 ─── * events
```

The local Python server selects the API automatically. The GitHub Pages demo selects the browser-only mode. These stores are independent. Tickets remain in desk.sqlite3 between server runs. The static demo stores tickets only in that browser.

## Lab sequence

1. Submit a classroom issue. Refresh and confirm the ticket still exists.
2. Open it in two tabs. Assign one copy to Facilities. Attempt to assign the other copy. Inspect the rejected HTTP request, then refresh.
3. Resolve the issue with notes. Reopen it with a reason. Compare the sequence of four events with the current status.
4. Filter by category, search for the ticket ID, and export all tickets to CSV.
5. Add a Transport category to both web/model.mjs and server.py. Extend test_server.py with a successful submission and a rejected unknown category.
6. Extend the schema to record an optional due date. Plan a migration for old databases, then add overdue filtering and tests.

## API

GET /api/tickets returns newest tickets first, each with its chronological events. POST to the same path with JSON. A successful action returns the complete ticket collection. Use the current id and version from the preceding response. For example, starting with an empty database, send each object as a separate request in sequence.

```json
{"action":"create","title":"Projector","details":"Room C-204","category":"Classroom","priority":"Normal"}
{"action":"assign","id":1,"version":1,"team":"Facilities"}
{"action":"resolve","id":1,"version":2,"note":"Cable replaced"}
{"action":"reopen","id":1,"version":3,"note":"Signal failed again"}
```

The server validates all transitions. A stale version or invalid input returns HTTP 400. A transaction commits the event and ticket change together.

## Verify

```sh
python3 -m unittest -v
```

Tests use temporary databases and ports. They cover the full workflow, concurrent edits, invalid input and static file access. For a database exercise, open desk.sqlite3 with SQLite and try this query.

```sql
SELECT t.id,t.title,t.status,COUNT(e.id) AS actions
FROM tickets t LEFT JOIN events e ON t.id=e.ticket
GROUP BY t.id ORDER BY t.id DESC;
```

## Viva

**Why use a foreign key?** It ties each activity to an existing ticket.

**Why check the version?** A second editor might still have an earlier copy. Rejecting that write keeps the first edit intact.

**Why use BEGIN IMMEDIATE?** SQLite reserves the write transaction before checking the version so competing writers cannot both act on the same version.

**What would a real campus deployment require?** Identity management, access rules for each role, privacy controls, a production web server, HTTPS, database backups and operational monitoring.
