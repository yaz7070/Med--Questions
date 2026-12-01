"""Build the FoM Block 4 study app into a single self-contained index.html."""
import pathlib, sys
here = pathlib.Path(__file__).resolve().parent
src = here / 'src'

def build(out_dir: pathlib.Path):
    shell = (src/'shell.html').read_text()
    data = '\n'.join((src/f).read_text() for f in ['w13.js','w14.js','w15.js','exam.js'])
    app = (src/'app.js').read_text()
    viz = '\n'.join((src/f).read_text() for f in ['viz13.js','viz14.js','viz15.js'])
    for part in (data, app, viz):
        assert '</script' not in part
    out = shell.replace('/*__DATA__*/', data).replace('/*__VIZ__*/', viz).replace('/*__APP__*/', app)
    out_dir.mkdir(parents=True, exist_ok=True)
    (out_dir/'index.html').write_text(out)
    return len(out)

if __name__ == '__main__':
    target = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else here/'out'
    print(build(target))
