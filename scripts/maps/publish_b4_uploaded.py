"""Publish the student's three Block 4 maps (made in Claude) as Nexus flowcharts.

Source: scripts/maps/b4-uploaded/<slug>.html (as uploaded).
Changes: the "Block maps" links point to the sibling pages instead of claude.ai,
and each page follows the Nexus light or dark toggle.
Run: python3 scripts/maps/publish_b4_uploaded.py
"""
import pathlib
import re

HERE = pathlib.Path(__file__).resolve().parent
OUT = HERE.parents[1] / "quartz" / "static" / "pages"
LINKS = {"G8aYT7bycGGcVCkoepomsf": "host-and-microbe-map.html",
         "RgXH9kiLMRMzgYwncXZdvB": "infection-workup-map.html",
         "XkJmxe4rnrny6QxDKBU4Nq": "prevention-and-immunity-map.html"}
THEME = ('<script>/* Nexus: follow the site toggle */(function(){var r=document.documentElement;'
         'function f(){try{var t=localStorage.getItem("theme");if(t)r.dataset.theme=t}catch(e){}}'
         'f();addEventListener("storage",function(e){if(e.key==="theme")f()})})();</script>')

for src in sorted((HERE / "b4-uploaded").glob("*.html")):
    s = src.read_text()
    for k, v in LINKS.items():
        s = s.replace(f"https://claude.ai/artifact/{k}", v)
    assert "claude.ai/artifact" not in s, src.name
    s = s.replace("<body>", "<body>\n" + THEME, 1)
    s = s.replace("<!doctype html>", f"<!doctype html>\n<!-- Published by scripts/maps/publish_b4_uploaded.py from scripts/maps/b4-uploaded/{src.name}. -->", 1)
    (OUT / src.name).write_text(s)
    print("wrote", src.name)

# Print styles and the zoom and print bar (scripts/maps/map_tools.py).
import sys  # noqa: E402
sys.path.insert(0, str(HERE))
import map_tools  # noqa: E402
for src in sorted((HERE / "b4-uploaded").glob("*.html")):
    map_tools.apply(OUT / src.name)
