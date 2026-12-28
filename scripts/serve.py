"""Local preview that behaves like the live site.

Run:  python3 scripts/serve.py        then open http://localhost:8000
Differences from "python3 -m http.server": pages never come from an old cached
copy, bad links show 404.html, /kaizen opens kaizen.html, the safety settings in
_headers are on, planning files listed in _redirects bounce to the home page, and
only this computer can connect.
"""
import functools
import http.server
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent


# "  Name: value" lines from _headers, the file the live host reads.
SAFETY = [line.strip().split(": ", 1) for line in (ROOT / "_headers").read_text(encoding="utf-8").splitlines()
          if line.startswith("  ") and ": " in line]

# "/docs/* / 302" lines from _redirects.
HIDDEN = [line.split() for line in (ROOT / "_redirects").read_text(encoding="utf-8").splitlines()
          if line.strip() and not line.startswith("#")]


class Handler(http.server.SimpleHTTPRequestHandler):
    # Windows can mislabel these file types, so name them here.
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map,
                      ".html": "text/html", ".css": "text/css", ".js": "text/javascript",
                      ".svg": "image/svg+xml", ".webp": "image/webp", ".mp4": "video/mp4"}

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        for name, value in SAFETY:
            self.send_header(name, value)
        super().end_headers()

    def send_head(self):
        path = self.path.split("?")[0]
        for source, target, code in HIDDEN:
            if path == source or (source.endswith("*") and path.startswith(source[:-1])):
                self.send_response(int(code))
                self.send_header("Location", target)
                self.send_header("Content-Length", "0")
                self.end_headers()
                return None
        return super().send_head()

    def translate_path(self, path):
        found = super().translate_path(path)
        return found + ".html" if pathlib.Path(found + ".html").is_file() else found

    def send_error(self, code, message=None, explain=None):
        if code != 404:
            return super().send_error(code, message, explain)
        body = (ROOT / "404.html").read_bytes()
        self.send_response(404)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    handler = functools.partial(Handler, directory=str(ROOT))
    print(f"Preview: http://localhost:{port}", flush=True)
    http.server.ThreadingHTTPServer(("127.0.0.1", port), handler).serve_forever()
