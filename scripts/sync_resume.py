"""Copy the body of src/resume_onepage.html into the resume.pdf viewer inside src/index.html.

Run after editing resume_onepage.html, then run make_pdf.sh so the download matches.
"""
from pathlib import Path
import re

SRC = Path(__file__).resolve().parents[1] / "src"

one = (SRC / "resume_onepage.html").read_text()
body = re.search(r"<body>(.*)</body>", one, re.S).group(1).strip()
assert "`" not in body and "${" not in body, "backticks would break the JS template string"
page = (SRC / "index.html").read_text()
block = "/*RESUME*/const RESUME_BODY=`" + body + "`;/*/RESUME*/"
assert "/*RESUME*/" in page, "RESUME marker missing in index.html"
page = re.sub(r"/\*RESUME\*/.*?/\*/RESUME\*/", lambda m: block, page, flags=re.S)
(SRC / "index.html").write_text(page)
print("synced", len(body), "chars")
