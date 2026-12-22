import re, pathlib

def edit(path, pairs):
    p = pathlib.Path(path); s = p.read_text(encoding='utf-8')
    for old, new in pairs:
        if new in s: continue
        assert s.count(old) == 1, f"{path} : bloc introuvable -> {old[:60]!r}"
        s = s.replace(old, new)
    p.write_text(s, encoding='utf-8'); print("OK", path)

edit('src/components/Hero.tsx', [
 ("delay: 2.5, duration: 1 ", "delay: 0.2, duration: 0.6 "),
 ("delay: 2.2, duration: 1.2,", "delay: 0.1, duration: 0.7,"),
 ("delay: 3.6, duration: 1 ", "delay: 0.35, duration: 0.6 "),
 ("delay: 2, duration: 1.5,", "delay: 0, duration: 0.7,"),
 ("delay: 2.8, duration: 1 ", "delay: 0.3, duration: 0.6 "),
 ('alt="Portrait"\n', 'alt="Portrait"\n                fetchPriority="high"\n'),
])
edit('src/App.tsx', [("transition={{ duration: 1.5 }}", "transition={{ duration: 0.4 }}")])

p = pathlib.Path('src/components/Loader.tsx'); s = p.read_text(encoding='utf-8')
if '1.15]' not in s:
    s, n = re.subn(r"scale: \[0\.8, 1, 150\]", "scale: [0.9, 1, 1, 1.15]", s)
    assert n == 1, "Loader.tsx : zoom introuvable"
    s, n = re.subn(r"times: \[0, 0\.1, 0\.8, 1\],\s*ease: \[0\.7, 0, 0\.3, 1\]",
                   "times: [0, 0.25, 0.75, 1],\n              ease: 'easeInOut'", s)
    assert n == 1, "Loader.tsx : transition introuvable"
    s, n = re.subn(r"\n\s*<motion\.div\s+initial=\{\{ opacity: 0 \}\}\s+animate=\{\{ opacity: \[0, 1, 0\] \}\}.*?/>", "", s, flags=re.S)
    assert n == 1, "Loader.tsx : flash introuvable"
    p.write_text(s, encoding='utf-8')
print("OK src/components/Loader.tsx")

w = 'src/components/BackgroundWaves.tsx'
if 'filter="url(#glow)"' in pathlib.Path(w).read_text():
    edit(w, [('fill="none"\n      filter="url(#glow)"\n', 'fill="none"\n')])

edit('index.html', [("<title>", '<link rel="preload" as="image" href="/image.png" />\n    <title>')])
