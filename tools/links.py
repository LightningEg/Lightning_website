"""Addresses without .html (owner, 2026-12-23): GitHub Pages serves features.html at /features, so every link says /features.

    python tools/links.py          # take .html out of every link on the live pages, sitemap.xml and llms.txt
    python tools/links.py --check  # list the pages that still have one; change nothing

The files keep their names; only addresses change. index.html is its folder: "./", "ar/", "https://lightningeg.com/".
The generators pass what they write through clean(). tools/site_check.py runs the check. Two addresses keep .html
because something outside this repository compares them letter by letter: the sign-in return address (Supabase's
allow list, js/forgeeks-account.js) and the story bonus link (the database rule, js/story-moderation.js).
archive/ is frozen and keeps its old links, which still open. To look at the site on your computer use tools/serve.py.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SITE = r"https://lightningeg\.com/"
FOLDERS = r"(?:(?:\.\.?|ar|archive|analytics|guideline)/)*"
RULES = [
    # <a href>, canonical, hreflang and the redirect pages' meta refresh, on this site only
    re.compile(rf"""(?P<pre>\bhref="|\burl=)(?P<dir>/?{FOLDERS})(?P<name>[\w.-]+)\.html(?=["#?])"""),
    # full addresses anywhere: og:url, JSON-LD, sitemap.xml, llms.txt
    re.compile(rf"(?P<pre>)(?P<dir>{SITE}{FOLDERS})(?P<name>[\w.-]+)\.html\b"),
]


def clean(text: str) -> str:
    """The same text with no .html in its links."""
    def one(m):
        if m["name"] == "index":
            return m["pre"] + (m["dir"] or "./")
        return m["pre"] + m["dir"] + m["name"]
    for rule in RULES:
        text = rule.sub(one, text)
    return text


def target(page: Path, link: str) -> Path | None:
    """The file a relative link opens, the way GitHub Pages finds it, or None."""
    path = (page.parent / link).resolve()
    for option in (path / "index.html" if path.is_dir() else path, path.with_name(path.name + ".html")):
        if option.is_file():
            return option
    return None


def pages():
    yield from sorted([*ROOT.glob("*.html"), *ROOT.glob("ar/*.html"), *ROOT.glob("analytics/*.html"), *ROOT.glob("guideline/*.html")])
    yield from (ROOT / "sitemap.xml", ROOT / "llms.txt")


def stale():
    for path in pages():
        old = path.read_text(encoding="utf-8")
        new = clean(old)
        if new != old:
            yield path, new


def errors():
    return [f"{p.relative_to(ROOT).as_posix()}: a link still ends in .html (run python tools/links.py)" for p, _ in stale()]


def main() -> int:
    if "--check" in sys.argv:
        found = errors()
        print("\n".join(found) or "Links: no .html left")
        return 1 if found else 0
    done = list(stale())
    for path, new in done:
        path.write_text(new, encoding="utf-8")
    print(f"Links: {len(done)} files changed")
    return 0


if __name__ == "__main__":
    sys.exit(main())
