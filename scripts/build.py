"""Build the deployable site: src/ -> dist/.

dist/ is exactly what gets deployed to Cloudflare Pages (functions/ deploys alongside it):
index.html, every file in src/assets/ (served from the root) and _headers.
"""
from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parents[1]
SRC, DIST = ROOT / "src", ROOT / "dist"

HEADERS = """/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
  Strict-Transport-Security: max-age=31536000
  Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self' https://api.web3forms.com; frame-ancestors 'none'; base-uri 'self'; form-action 'none'
"""


def main():
    shutil.rmtree(DIST, ignore_errors=True)
    DIST.mkdir()
    html = (SRC / "index.html").read_text()
    html = html.replace("<title>Saurav Adhikari resume</title>",
                        "<title>Saurav Adhikari · Senior Data Engineer</title>")
    (DIST / "index.html").write_text(html)
    for f in sorted((SRC / "assets").iterdir()):
        if f.is_file() and not f.name.startswith("."):
            shutil.copy2(f, DIST / f.name)
    (DIST / "_headers").write_text(HEADERS)
    print("built", DIST.relative_to(ROOT), sorted(p.name for p in DIST.iterdir()))


if __name__ == "__main__":
    main()
