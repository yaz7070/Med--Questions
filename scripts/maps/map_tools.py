"""Add print styles and a zoom and print bar to every flowchart page.

Run from the repo root after any flowchart HTML changes: python3 scripts/maps/map_tools.py
(publish_b4_uploaded.py runs it too). It edits quartz/static/pages/<slug>.html for every "flow" item in
scripts/items.py. The block sits between two markers, so running it again replaces it.

Print: light colours whatever the site theme, landscape pages, no sticky bars, and boxes that do not
split across pages. Bar: zoom out, zoom level (tap to reset), zoom in, and Print. The PDFs on the site
come from these print styles (scripts/maps/make_pdfs.cjs).
"""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "scripts"))
from items import ITEMS  # noqa: E402

PAGES = ROOT / "quartz" / "static" / "pages"
START, END = "<!-- nexus-map-tools -->", "<!-- /nexus-map-tools -->"

BLOCK = START + """
<style id="nx-print">
.nx-tools{position:fixed;right:max(14px,env(safe-area-inset-right));bottom:max(14px,env(safe-area-inset-bottom));z-index:50;display:flex;align-items:center;gap:2px;padding:4px;border-radius:999px;background:var(--surface,#fff);border:1px solid var(--line,#ccc);box-shadow:0 2px 6px rgba(0,0,0,.08),0 8px 24px rgba(0,0,0,.12);font:600 14px/1 system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--ink,#222)}
.nx-tools button{min-width:44px;height:44px;border:0;border-radius:999px;background:none;color:inherit;font:inherit;cursor:pointer;padding:0 12px}
.nx-tools button:hover{background:var(--test,rgba(0,0,0,.06))}
.nx-tools button:focus-visible{outline:2px solid currentColor;outline-offset:-3px}
.nx-tools .z{min-width:62px;font-variant-numeric:tabular-nums}
.nx-tools .pr{border-left:1px solid var(--line,#ccc);border-radius:0 999px 999px 0}
@media print{
  @page{size:A4 landscape;margin:8mm}
  .nx-tools{display:none!important}
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-shadow:none!important;animation:none!important;transition:none!important}
  html,body{background:#fff!important;zoom:1!important}
  body{padding:0!important;font-size:12px}
  [style*="sticky"],nav,header,.jump,.jumpbar{position:static!important}
  tr,li,.card,.box,.node,.dx,.test,.if,.tag,.step,.steps>div,.pill,.res,.result,[class*="box"],[class*="node"]{break-inside:avoid}
  h1,h2,h3,h4{break-after:avoid}
  a{color:inherit;text-decoration:none}
}
</style>
<div class="nx-tools" role="toolbar" aria-label="Map tools">
  <button type="button" data-z="-1" aria-label="Zoom out" title="Zoom out">&minus;</button>
  <button type="button" class="z" data-z="0" aria-label="Reset zoom" title="Reset zoom">100%</button>
  <button type="button" data-z="1" aria-label="Zoom in" title="Zoom in">+</button>
  <button type="button" class="pr" data-print aria-label="Print or save as PDF" title="Print or save as PDF">Print</button>
</div>
<script>
/* Nexus map tools: zoom (kept for this tab), print in light colours, and the same keys as a browser (+, -, 0). */
(function(){
  var r=document.documentElement, b=document.body, key="nx-zoom:"+location.pathname, steps=[.5,.6,.7,.8,.9,1,1.1,1.25,1.5,1.75,2];
  var z=1; try{ z=parseFloat(sessionStorage.getItem(key))||1; }catch(e){}
  var lab=document.querySelector(".nx-tools .z");
  function set(v){ z=Math.min(2,Math.max(.5,v)); b.style.zoom=z===1?"":z; lab.textContent=Math.round(z*100)+"%"; try{ sessionStorage.setItem(key,z); }catch(e){} }
  function step(d){ var i=steps.indexOf(z); if(i<0){ i=steps.findIndex(function(s){return s>=z;}); } set(d===0?1:steps[Math.min(steps.length-1,Math.max(0,i+d))]); }
  document.querySelectorAll(".nx-tools [data-z]").forEach(function(x){ x.onclick=function(){ step(+x.dataset.z); }; });
  document.querySelector(".nx-tools [data-print]").onclick=function(){ print(); };
  addEventListener("keydown",function(e){ if(e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    if(e.key==="+"||e.key==="="){ step(1); e.preventDefault(); } else if(e.key==="-"){ step(-1); e.preventDefault(); } else if(e.key==="0"){ step(0); } });
  var was=null, shut=[];
  addEventListener("beforeprint",function(){ was=r.getAttribute("data-theme"); r.setAttribute("data-theme","light"); b.style.zoom="";
    shut=[].slice.call(document.querySelectorAll("details:not([open])")); shut.forEach(function(d){ d.open=true; }); });
  addEventListener("afterprint",function(){ if(was===null) r.removeAttribute("data-theme"); else r.setAttribute("data-theme",was); shut.forEach(function(d){ d.open=false; }); set(z); });
  /* The wrapper page asks for print with a message, so its Print button works from the site bar. */
  addEventListener("message",function(e){ if(e.origin===location.origin && e.data==="nexus-print") print(); });
  set(z);
})();
</script>
""" + END


def flow_slugs():
    return [it[1] for it in ITEMS if it[5] == "flow"]


def apply(path):
    s = path.read_text()
    s = re.sub(re.escape(START) + r".*?" + re.escape(END) + r"\n?", "", s, flags=re.S)
    i = s.rfind("</body>")
    s = (s[:i] + BLOCK + "\n" + s[i:]) if i >= 0 else (s.rstrip() + "\n" + BLOCK + "\n")
    path.write_text(s)


if __name__ == "__main__":
    for slug in flow_slugs():
        apply(PAGES / f"{slug}.html")
        print("tools", slug)
