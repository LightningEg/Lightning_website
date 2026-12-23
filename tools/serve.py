"""Show the site on this computer the way GitHub Pages does: /features opens features.html.

    python tools/serve.py [port]   # then open http://localhost:8000
"""
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


class Pages(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        found = Path(super().translate_path(path))
        page = found.with_name(found.name + ".html")
        return str(page if not found.exists() and page.is_file() else found)


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    print(f"http://localhost:{port}")
    ThreadingHTTPServer(("127.0.0.1", port), partial(Pages, directory=ROOT)).serve_forever()
