"""Local preview server for Chalet Les Plumes: like `python3 -m http.server 8090`, but tells the browser never to cache, so edits show on a normal reload."""
import http.server, functools, sys
class NoCache(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, must-revalidate")
        super().end_headers()
port = int(sys.argv[1]) if len(sys.argv) > 1 else 8090
http.server.ThreadingHTTPServer(("", port), functools.partial(NoCache, directory=".")).serve_forever()
