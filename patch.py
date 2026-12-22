import re, pathlib

def edit(path, pairs):
    p = pathlib.Path(path); s = p.read_text(encoding='utf-8')
    for old, new in pairs:
        if new in s: continue
        assert s.count(old) == 1, f"{path} : bloc introuvable -> {old[:60]!r}"
        s = s.replace(old, new)
    p.write_text(s, encoding='utf-8'); print("OK", path)

# 1. Chemins -> WebP
p = pathlib.Path('src/data/projects.ts'); s = p.read_text(encoding='utf-8')
s = s.replace("src: `/${20 + i}.png`", "src: `/projects/bensikin/a${20 + i}.webp`")
s = s.replace("coverImage: '/24.png'", "coverImage: '/projects/bensikin/a24.webp'")
s = re.sub(r"(/projects/[^'`\n\"]+)\.(png|jpe?g)(['`])", r"\1.webp\3", s)
p.write_text(s, encoding='utf-8'); print("OK projects.ts")

# 2. Galerie : miniatures légères, image active prioritaire
edit('src/components/ProjectGalleryModal.tsx', [
 ('src={img.src}\n', "src={img.src.replace(/\\/([^/]+)$/, '/thumbs/$1')}\n"),
 ('alt={currentImage.alt}\n                      loading="lazy"', 'alt={currentImage.alt}\n                      loading="eager"'),
])

# 3. Une seule boucle Lenis, avec nettoyage
p = pathlib.Path('src/App.tsx'); s = p.read_text(encoding='utf-8')
if 'const update =' not in s:
    s, n = re.subn(r"    function raf\(time: number\).*?lenis\.destroy\(\);\n",
      "    const update = (time: number) => lenis.raf(time * 1000);\n"
      "    lenis.on('scroll', ScrollTrigger.update);\n"
      "    gsap.ticker.add(update);\n\n"
      "    return () => {\n"
      "      gsap.ticker.remove(update);\n"
      "      lenis.destroy();\n", s, flags=re.S)
    assert n == 1, "App.tsx : bloc Lenis introuvable"
    p.write_text(s, encoding='utf-8')
print("OK src/App.tsx")

# 4. Loader : une fois par session, accueil seulement, plus court
edit('src/App.tsx', [
 ("useState(true);", "useState(\n    () => window.location.pathname === '/' && !sessionStorage.getItem('intro')\n  );"),
 ("onComplete={() => setLoading(false)}", "onComplete={() => { sessionStorage.setItem('intro', '1'); setLoading(false); }}"),
])
edit('src/components/Loader.tsx', [
 ("Math.random() * 5) + 1;", "Math.random() * 5) + 8;"),
 ("setShowWelcome(true), 400)", "setShowWelcome(true), 100)"),
 ("transition={{ duration: 0.8 }}", "transition={{ duration: 0.3 }}"),
 ("duration: 2, \n", "duration: 1, \n"),
 ("duration: 2.2,", "duration: 1.1,"),
])
