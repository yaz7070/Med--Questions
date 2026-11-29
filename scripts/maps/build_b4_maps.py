"""Write the Block 4 weekly flowchart maps (Block 3 map style).
Run: python3 scripts/maps/build_b4_maps.py
"""
import pathlib
import sys

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import lib  # noqa: E402
import w13, w14, w15  # noqa: E402

OUT = HERE.parents[1] / "quartz" / "static" / "pages"

for m in (w13, w14, w15):
    (OUT / f"{m.SLUG}.html").write_text(lib.page(m.TITLE, m.INTRO, m.CHARTS, m.FOOTER))
    print("wrote", m.SLUG)
