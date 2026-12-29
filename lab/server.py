"""Local single-classroom sandbox. Run with python3 server.py."""
import json
import os
import sqlite3
from contextlib import closing
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DB = ROOT / 'desk.sqlite3'
CATEGORIES = ['Classroom', 'Library', 'Hostel', 'IT', 'Other']
PRIORITIES = ['Low', 'Normal', 'High']
TEAMS = ['Facilities', 'IT support', 'Student services']
STEPS = {'Open': ('assign', 'In progress'), 'In progress': ('resolve', 'Resolved'),
         'Resolved': ('reopen', 'Open')}


def initialize(path):
    with closing(sqlite3.connect(path)) as db:
        db.executescript((ROOT / 'schema.sql').read_text())


def field(body, key, limit, allowed=None):
    value = body.get(key)
    if not isinstance(value, str) or not 0 < len(value.strip()) <= limit:
        raise ValueError(f'Enter a valid {key} (up to {limit} characters).')
    value = value.strip()
    if allowed and value not in allowed:
        raise ValueError(f'Unknown {key}.')
    return value


def desk(path, body=None):
    with closing(sqlite3.connect(path, timeout=5)) as db, db:
        db.row_factory = sqlite3.Row
        db.execute('PRAGMA foreign_keys=ON')
        db.execute('BEGIN' if body is None else 'BEGIN IMMEDIATE')
        if body is not None:
            if not isinstance(body, dict):
                raise ValueError('Expected an object.')
            action = field(body, 'action', 12)
            now = datetime.now(timezone.utc).isoformat(timespec='milliseconds')
            if action == 'create':
                values = (field(body, 'title', 90), field(body, 'details', 600),
                          field(body, 'category', 20, CATEGORIES),
                          field(body, 'priority', 10, PRIORITIES))
                ticket = db.execute('INSERT INTO tickets(title,details,category,priority) VALUES(?,?,?,?)',
                                    values).lastrowid
                msg = 'Ticket submitted'
            else:
                ticket = body.get('id')
                if type(ticket) is not int or not 0 < ticket < 2**63:
                    raise ValueError('Invalid ticket ID.')
                old = db.execute('SELECT * FROM tickets WHERE id=?', (ticket,)).fetchone()
                if old is None:
                    raise ValueError('Unknown ticket.')
                expected, status = STEPS[old['status']]
                if action != expected or old['version'] != body.get('version'):
                    raise ValueError('This ticket changed. Refresh and try again.')
                team = old['team']
                if action == 'assign':
                    team = field(body, 'team', 30, TEAMS)
                    msg = 'Assigned to ' + team
                else:
                    if action == 'reopen':
                        team = ''
                    msg = ('Resolved · ' if action == 'resolve' else 'Reopened · ') + field(body, 'note', 300)
                db.execute('UPDATE tickets SET status=?,team=?,version=version+1 WHERE id=?',
                           (status, team, ticket))
            db.execute('INSERT INTO events(ticket,action,message,at) VALUES(?,?,?,?)',
                       (ticket, action, msg, now))
        tickets = {r['id']: dict(r, events=[]) for r in db.execute('SELECT * FROM tickets ORDER BY id DESC')}
        for row in db.execute('SELECT * FROM events ORDER BY id'):
            tickets[row['ticket']]['events'].append(dict(row))
        return list(tickets.values())


class Handler(BaseHTTPRequestHandler):
    def send(self, data, kind='application/json', status=200):
        if kind == 'application/json':
            data = json.dumps(data).encode()
        self.send_response(status)
        self.send_header('Content-Type', kind + '; charset=utf-8')
        self.send_header('Content-Length', str(len(data)))
        self.send_header('Cache-Control', 'no-store')
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.end_headers()
        self.wfile.write(data)

    def dispatch(self, write=False):
        host = self.headers.get('Host')
        if host not in [f'{name}:{self.server.server_port}' for name in ('localhost','127.0.0.1')]:
            return self.send({'error':'Use the local address.'}, status=403)
        if self.path == '/api/tickets':
            body = None
            if write:
                if (self.headers.get_content_type() != 'application/json' or
                        self.headers.get('Origin', 'http://'+host) != 'http://'+host):
                    return self.send({'error':'Same-origin JSON required.'}, status=403)
                size = int(self.headers.get('Content-Length','0'))
                if not 0 < size <= 8192:
                    raise ValueError('Invalid request size.')
                body = json.loads(self.rfile.read(size))
                if not isinstance(body,dict):
                    raise ValueError('Expected JSON object.')
            return self.send(desk(DB, body))
        files = {'/':'text/html','/desk.css':'text/css','/desk.mjs':'text/javascript',
                 '/model.mjs':'text/javascript'}
        if write or self.path not in files:
            return self.send({'error':'Unknown route'}, status=404)
        name = self.path[1:] or 'index.html'
        data = (ROOT/'web'/name).read_bytes()
        if name == 'index.html':
            data = data.replace(b'data-store="browser"', b'data-store="server"')
        self.send(data, files[self.path])

    def handle_request(self, write):
        try:
            self.dispatch(write)
        except (ValueError, RecursionError):
            self.send({'error':'Invalid input or ticket changed. Refresh and try again.'}, status=400)
        except sqlite3.Error:
            self.send({'error':'Database unavailable. Please retry.'}, status=503)

    def do_GET(self):
        self.handle_request(False)

    def do_POST(self):
        self.handle_request(True)


if __name__ == '__main__':
    initialize(DB)
    port = int(os.getenv('PORT','8080'))
    print(f'Open http://127.0.0.1:{port}', flush=True)
    ThreadingHTTPServer(('127.0.0.1',port), Handler).serve_forever()
