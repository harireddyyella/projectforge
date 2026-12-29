PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS tickets (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL, details TEXT NOT NULL,
  category TEXT NOT NULL, priority TEXT NOT NULL,
  team TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'Open' CHECK (status IN ('Open','In progress','Resolved')),
  version INTEGER NOT NULL DEFAULT 1
);
CREATE TABLE IF NOT EXISTS events (
  id INTEGER PRIMARY KEY,
  ticket INTEGER NOT NULL REFERENCES tickets(id),
  action TEXT NOT NULL CHECK (action IN ('create','assign','resolve','reopen')),
  message TEXT NOT NULL, at TEXT NOT NULL
);
