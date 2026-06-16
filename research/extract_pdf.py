import sys
from pypdf import PdfReader

jobs = [
    (r"C:\Users\mrbee\.claude\projects\C--Users-mrbee-Downloads-secret\404baf84-8504-47d2-a6ee-7ea8f559ebc5\tool-results\webfetch-1781591896760-qay3h5.pdf",
     r"C:\Users\mrbee\Downloads\secret\thai-legal-kb\research\act_feed_2558.txt"),
    (r"C:\Users\mrbee\.claude\projects\C--Users-mrbee-Downloads-secret\404baf84-8504-47d2-a6ee-7ea8f559ebc5\tool-results\webfetch-1781591897484-t9l0tl.pdf",
     r"C:\Users\mrbee\Downloads\secret\thai-legal-kb\research\act_trademark_2534.txt"),
]

for src, dst in jobs:
    try:
        r = PdfReader(src)
        n = len(r.pages)
        parts = []
        for i, p in enumerate(r.pages):
            t = p.extract_text() or ""
            parts.append(f"\n===== PAGE {i+1}/{n} =====\n{t}")
        text = "".join(parts)
        with open(dst, "w", encoding="utf-8") as f:
            f.write(text)
        print(f"OK {dst} pages={n} chars={len(text)}")
    except Exception as e:
        print(f"ERR {src}: {e}")
