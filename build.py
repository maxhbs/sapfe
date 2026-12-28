#!/usr/bin/env python3
# 零依赖构建：拼回单文件 HTML，版本号保持不变（v0.8.7e）
import os, hashlib, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, "src")


def read(p):
    return open(p, encoding="utf-8").read()


order = [l.strip() for l in open(os.path.join(SRC, "_build_order.txt")) if l.strip()]
js = "".join(read(os.path.join(SRC, f)) for f in order)

tpl = read(os.path.join(ROOT, "index.template.html"))
tpl = tpl.replace("/*__MAIN_JS__*/", js)
for line in open(os.path.join(SRC, "_css_map.txt")):
    line = line.rstrip("\n")
    if not line:
        continue
    sentinel, cf = line.split("\t")
    tpl = tpl.replace(sentinel, read(os.path.join(SRC, cf)))

# Inject a content-derived build hash so the mobile self-refresh trigger
# changes on every publish, breaking stale webview caches.
content_hash = hashlib.md5(tpl.encode("utf-8")).hexdigest()
short_hash = content_hash[:8]
tpl = tpl.replace("var h='9eb044a7';", f"var h='{short_hash}';")
tpl = tpl.replace('content="f7853034ee9782393ee526b12aeea7c2"', f'content="{content_hash}"')

out = tpl
os.makedirs(os.path.join(ROOT, "dist"), exist_ok=True)
target = os.path.join(ROOT, "dist", "SAPfe_v0.8.7e.html")
open(target, "w").write(out)
open(os.path.join(ROOT, "dist", "index.html"), "w").write(out)

# Launch/splash page: a tiny, stable entry that shows the SAPfe logo animation,
# then redirects to index.html with the current build hash as a cache-buster.
# It is content-stable on purpose (no build hash baked in) so webviews that
# aggressively cache the entry URL keep caching the SAME harmless splash,
# instead of a stale copy of the full app. Copy verbatim after hash injection.
launch_src = os.path.join(ROOT, "launch.html")
if os.path.exists(launch_src):
    open(os.path.join(ROOT, "dist", "launch.html"), "w").write(read(launch_src))

# Version beacon for the mobile webview self-refresh (main.js versionGuard reads
# sapfe-version.txt and compares it with <meta name="build">). Must be the build id.
open(os.path.join(ROOT, "dist", "sapfe-version.txt"), "w").write(content_hash + "\n")

md5 = hashlib.md5(out.encode("utf-8")).hexdigest()
print("MD5", md5, "bytes", len(out), "build", short_hash)
if "--check" in sys.argv:
    src = open("/tmp/sapfe_abc.html", encoding="utf-8").read()
    print("BYTE-IDENTICAL" if out == src else "DRIFT")
