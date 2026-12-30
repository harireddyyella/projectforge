"""Cutroom private loopback server. Run from the extracted studio folder."""
import base64
import getpass
import json
import os
import sys
import threading
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.error import HTTPError

ROOT = Path(__file__).resolve().parent
HOST = '127.0.0.1:8773'
ORIGIN = 'http://' + HOST
ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/interactions'
LOCK = threading.Lock()
FILES = {'/studio/' + f.name: f for f in ROOT.iterdir() if f.suffix in {'.html','.mjs','.css'}}
FILES.update({'/studio/':ROOT/'index.html','/ai.mjs':ROOT.parent/'ai.mjs','/model.mjs':ROOT.parent/'model.mjs'})

def payload(obj):
    prompt = obj.get('prompt')
    seconds, aspect = obj.get('seconds'), obj.get('aspect')
    if not isinstance(prompt,str) or not 1 <= len(prompt.strip()) <= 600:
        raise ValueError
    if type(seconds) is not int or not 3 <= seconds <= 15 or aspect not in ('16:9','9:16') or obj.get('confirmed') is not True:
        raise ValueError
    return {'model':'gemini-omni-1.2-flash',
            'input':'Create original, realistic cinematic footage. No music, dialogue or soundtrack. '+prompt.strip(),
            'response_format':{'type':'video','aspect_ratio':aspect,'duration':str(seconds)+'s'}}

def decode(reply):
    for step in reply.get('steps',[]):
        if step.get('type') != 'model_output':
            continue
        for c in step.get('content',[]):
            if c.get('type')=='video' and c.get('mime_type')=='video/mp4' and c.get('data'):
                return base64.b64decode(c['data'],validate=True)
    raise RuntimeError('No video returned')

class Editor(BaseHTTPRequestHandler):
    def send(self,code,body,mime='text/plain'):
        if isinstance(body,str):
            body=body.encode()
        self.send_response(code)
        self.send_header('Content-Type',mime)
        self.send_header('Cache-Control','no-store')
        self.send_header('X-Frame-Options','DENY')
        self.send_header('Content-Length',str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.headers.get('Host')!=HOST:
            return self.send(403,'Local requests only')
        file=FILES.get(self.path.split('?')[0])
        if not file:
            return self.send(404,'Open /studio/ in the local editor.')
        self.send(200,file.read_bytes(),{'.html':'text/html; charset=utf-8','.css':'text/css','.mjs':'text/javascript'}[file.suffix])

    def do_POST(self):
        if self.path!='/generate' or self.headers.get('Host')!=HOST or self.headers.get('Origin')!=ORIGIN or self.headers.get('Content-Type')!='application/json':
            return self.send(403,'Use the local Cutroom window.')
        try:
            n=int(self.headers['Content-Length'])
            if not 0<n<=8192:
                raise ValueError
            body=payload(json.loads(self.rfile.read(n)))
        except (TypeError,ValueError,AttributeError):
            return self.send(400,'Check prompt and settings.')
        if not self.server.key:
            return self.send(503,'Restart server.py with a Gemini API key to use realistic mode.')
        if not LOCK.acquire(False):
            return self.send(409,'A generation is already running.')
        try:
            req=Request(ENDPOINT,data=json.dumps(body).encode(),headers={'Content-Type':'application/json','x-goog-api-key':self.server.key})
            with urlopen(req,timeout=600) as response:
                clip=decode(json.load(response))
        except HTTPError as exc:
            return self.send(502,'Google returned HTTP '+str(exc.code)+'. Check key, billing, availability and quota before retrying.')
        except Exception:
            return self.send(502,'No usable MP4 returned. Check your Google usage before retrying.')
        finally:
            LOCK.release()
        self.send(200,clip,'video/mp4')

if __name__=='__main__':
    with ThreadingHTTPServer(('127.0.0.1',8773),Editor) as server:
        server.key=os.environ.get('GEMINI_API_KEY','')
        if not server.key and sys.stdin.isatty():
            server.key=getpass.getpass('Gemini API key (hidden, Enter for animation only): ').strip()
        print('Open '+ORIGIN+'/studio/ · Ctrl+C to stop',flush=True)
        if '--no-open' not in sys.argv:
            webbrowser.open(ORIGIN+'/studio/')
        server.serve_forever()
