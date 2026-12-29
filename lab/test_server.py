import json
import tempfile
import unittest
import threading
from concurrent.futures import ThreadPoolExecutor
from urllib.request import urlopen, Request
from urllib.error import HTTPError
from pathlib import Path
import server

create = dict(action='create',title='Projector',details='No signal',category='Classroom',priority='Normal')
assign = dict(id=1,version=1,action='assign',team='Facilities')


class TestDesk(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        server.DB = Path(folder.name)/'test.db'
        server.initialize(server.DB)
        self.httpd = server.ThreadingHTTPServer(('127.0.0.1',0),server.Handler)
        self.base = f'http://127.0.0.1:{self.httpd.server_port}'
        threading.Thread(target=self.httpd.serve_forever,daemon=True).start()
        self.addCleanup(self.httpd.server_close)
        self.addCleanup(self.httpd.shutdown)

    def api(self, data=None):
        raw=json.dumps(data).encode() if data else None
        req=Request(self.base+'/api/tickets',raw,{'Content-Type':'application/json'})
        with urlopen(req,timeout=5) as res:
            return json.load(res)

    def test_workflow(self):
        self.assertEqual(self.api(),[])
        self.assertEqual(self.api(create)[0]['status'],'Open')
        self.assertEqual(self.api(assign)[0]['status'],'In progress')
        self.assertEqual(self.api(dict(id=1,action='resolve',version=2,note='Fixed'))[0]['status'],'Resolved')
        self.api(dict(id=1,action='reopen',version=3,note='Still failing'))
        server.initialize(server.DB)
        row=self.api()[0]
        self.assertEqual([row['status'],row['team'],len(row['events'])],['Open','',4])

    def test_invalid(self):
        for bad in [assign,dict(create,title=' '),dict(create,priority='X'),dict(create,details='a'*601)]:
            with self.assertRaises(HTTPError) as err:
                self.api(bad)
            self.assertEqual(err.exception.code,400)
        self.assertEqual(self.api(),[])

    def test_concurrent_writes(self):
        self.api(create)
        def claim(_):
            try:
                self.api(assign)
                return 200
            except HTTPError as err:
                return err.code
        with ThreadPoolExecutor(2) as pool:
            self.assertEqual(sorted(pool.map(claim,range(2))),[200,400])
        self.assertEqual(len(self.api()[0]['events']),2)

    def test_local_ui(self):
        with urlopen(self.base+'/') as r:
            self.assertIn(b'data-store="server"',r.read())
        for file in ['desk.mjs','model.mjs','desk.css']:
            with urlopen(self.base+'/'+file) as r:
                self.assertEqual(r.status,200)
        with self.assertRaises(HTTPError):
            urlopen(self.base+'/desk.sqlite3')


if __name__ == '__main__':
    unittest.main()
