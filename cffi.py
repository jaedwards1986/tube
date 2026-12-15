from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.parse import urlparse, parse_qs
from curl_cffi import requests as rq
class H(BaseHTTPRequestHandler):
    def do_GET(self):
        u = parse_qs(urlparse(self.path).query).get('u',[''])[0]
        try:
            r = rq.get(u, impersonate='chrome', timeout=15)
            self.send_response(r.status_code)
            self.send_header('content-type', r.headers.get('content-type','text/html'))
            self.send_header('access-control-allow-origin','*')
            self.end_headers(); self.wfile.write(r.content)
        except Exception as e:
            self.send_response(502); self.end_headers(); self.wfile.write(str(e).encode())
    def log_message(self,*a): pass
HTTPServer(('127.0.0.1',8788),H).serve_forever()
