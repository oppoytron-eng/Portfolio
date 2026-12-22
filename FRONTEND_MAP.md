# FRONTEND_MAP — Elevate Portfolio

Source unique de vérité sur l'architecture frontend, les zones d'interface et les pistes de performance du site.
> **Statut** : Cartographie initiale créée sans aucune modification du code existant.
> **Convention** : Toute information non vérifiable directement dans le code ou sur disque est marquée **« À confirmer »**. Aucune mesure de vitesse runtime (LCP, INP, CLS, FPS, Lighthouse) n'a été effectuée ni inventée.

---

## 1. Vue d'ensemble

### Stack technique (vérifiée dans `package.json`, `vite.config.ts`, `tsconfig.json`)
| Catégorie | Outil / Version déclarée | Rôle réel observé |
|---|---|---|
| Framework UI | `react` `^19.0.1`, `react-dom` `^19.0.1` | SPA client-side (`StrictMode` dans `src/main.tsx`) |
| Langage | `typescript` `~5.8.2` | Typage (`tsc --noEmit` via `npm run lint`) |
| Bundler | `vite` `^6.2.3`, `@vitejs/plugin-react` `^5.0.4` | Build SPA (`vite build`) et serveur dev sur `0.0.0.0:3000` |
| Routage | `react-router-dom` `^7.14.2` | `BrowserRouter` avec 2 routes |
| Styles | `tailwindcss` `^4.1.14`, `@tailwindcss/vite` `^4.1.14` | Utilitaires CSS + `@theme` dans `src/index.css` |
| Animations | `gsap` `^3.15.0` (`ScrollTrigger`), `motion` `^12.23.24` (Framer Motion) | Apparitions, parallaxe, épinglage scroll, modale |
| Scroll fluide | `lenis` `^1.3.23` | Défilement lissé global dans `src/App.tsx` |
| Icônes | `lucide-react` `^0.546.0` | Icônes vectorielles SVG inline |
| Dépendances installées mais **non importées** dans `src/` | `@google/genai`, `express`, `dotenv`, `clsx`, `tailwind-merge` | `clsx` et `tailwind-merge` ne sont utilisés que dans `src/lib/utils.ts` (`cn`), qui n'est importé nulle part. Usage backend éventuel : **À confirmer** |

> **Note sur les métadonnées** : `metadata.json` déclare `MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API`, et `vite.config.ts` injecte `process.env.GEMINI_API_KEY`. Aucun appel API Gemini ni route `/api/*` n'existe dans `src/`.

### Structure des dossiers (vérifiée)
```text
/
├── index.html                        # Point d'entrée HTML, meta OG, titre "Elevate Portfolio"
├── metadata.json                     # Nom, description, capabilities AI Studio
├── package.json                      # Scripts dev/build/preview/clean/lint et dépendances
├── tsconfig.json                     # Configuration TypeScript (bundler, noEmit)
├── vite.config.ts                    # Plugins React/Tailwind, alias "@", serveur port 3000
├── favicon.ico                       # Icône racine (hors public/)
├── public/                           # 23 Mo au total (copié tel quel dans dist/)
│   ├── favicon.ico                   # 240 Ko (non référencé dans index.html)
│   ├── image.png                     # 230 Ko (portrait du Hero, 467×534)
│   ├── b3.jpeg                       # 48 Ko (capture mobile NjangiPay non référencée dans projects.ts)
│   ├── 1.png … 15.png                # Doublons exacts (MD5) de public/projects/scolia/*
│   ├── 20.png … 24.png               # Utilisés par MBIO-BACK-OFFICE (doublons MD5 de bensikin/a20..a24.png)
│   ├── assets/aistudio/              # Pièces jointes de session (présentes dans public/ et copiées dans dist/)
│   └── projects/                     # Images classées par projet
│       ├── beauty/     (4,4 Mo, 4 PNG)     b1.png … b4.png
│       ├── bensikin/   (2,3 Mo, 10 PNG + 7 JPG)  k1–k5, a20–a24, bs, bs1–bs6
│       ├── drone/      (4,3 Mo, 4 PNG)     D1.png … D4.png
│       ├── kmerfarm/   (886 Ko, 8 JPEG)    f1.jpeg … f8.jpeg
│       ├── kyra/       (2,1 Mo, 4 PNG)     c1.png … c4.png
│       ├── njangi/     (965 Ko, 4 PNG + 3 JPG/JPEG)  n_m, n_m1, n_m2, n_w, n_w1–n_w3
│       ├── scolia/     (2,2 Mo, 15 PNG)    1.png … 15.png
│       └── web-eta/    (1,5 Mo, 6 PNG)     p1.png … p6.png
└── src/
    ├── main.tsx                      # Montage React dans #root
    ├── index.css                     # @import Google Fonts, Tailwind, @theme, keyframes & effets néon
    ├── App.tsx                       # Router, Lenis, grille de fond, Loader, Header
    ├── constants.ts                  # CONTACT_INFO et SOCIAL_LINKS
    ├── data/
    │   └── projects.ts               # Source unique typée (PROJECTS, helpers)
    ├── lib/
    │   └── utils.ts                  # Helper cn() (non utilisé)
    ├── pages/
    │   └── ProjectDetail.tsx         # Page fiche projet /project/:id
    └── components/
        ├── Loader.tsx                # Écran d'initialisation bloquant + zoom WELCOME
        ├── BackgroundWaves.tsx       # Fond SVG fixe (60 courbes floutées liées au scroll)
        ├── Header.tsx                # Barre de navigation fixe globale
        ├── Hero.tsx                  # Section d'accueil (nom, portrait, statut, icônes flottantes)
        ├── OpticalIllusion.tsx       # Motif géométrique rotatif en arrière-plan du Hero
        ├── About.tsx                 # Section Mission / À propos avec effet de profondeur
        ├── Showcase.tsx              # Fenêtre desktop épinglée GSAP + rendu de ProjectsGrid
        ├── ProjectsGrid.tsx          # Grille filtrable de tous les projets
        ├── ProjectGalleryModal.tsx   # Lightbox plein écran partagée
        ├── TechStack.tsx             # Grille des 12 technologies
        └── Contact.tsx               # Formulaire de contact (non branché) et footer social
```

### Pages et routes (vérifiées dans `src/App.tsx`)
| Route | Composant | Ancres / Paramètres | Remarque |
|---|---|---|---|
| `/` | `Home` (inline dans `src/App.tsx`) | `#about`, `#works`, `#projects`, `#contact` | Scroll vers ancre via `ScrollToAnchor` |
| `/project/:id` | `ProjectDetail` (`src/pages/ProjectDetail.tsx`) | `:id` = `project.id` ou `project.aliases` (`scolia`, `web-eta`, `beauty-liard`) | Affiche « Projet introuvable » si ID inconnu. Aucune route fallback `*` (404) n'est définie dans `<Routes>`. |

---

## 2. Arborescence (Mermaid)

```mermaid
flowchart TD
    Root["main.tsx → App.tsx (BrowserRouter)"]

    Root --> ScrollAnchor["ScrollToAnchor (utilitaire)"]
    Root --> GlobalBG["APP-01 · BackgroundWaves.tsx"]
    Root --> GlobalGrid["APP-02 · Grille verticale fixe (inline App.tsx)"]
    Root --> Loader["APP-03 · Loader.tsx (bloquant jusqu'à onComplete)"]
    Root --> Header["GLOBAL-01 · Header.tsx (fixe)"]
    Root --> Routes["Routes"]

    Routes --> HomePage["Page / · Home (App.tsx)"]
    Routes --> DetailPage["Page /project/:id · ProjectDetail.tsx"]

    HomePage --> Hero["HOME-01 · Hero.tsx"]
    Hero --> Illusion["HOME-01a · OpticalIllusion.tsx"]
    HomePage --> About["HOME-02 · About.tsx (#about)"]
    HomePage --> Showcase["HOME-03 · Showcase.tsx (#works)"]
    Showcase --> ProjectsGrid["HOME-04 · ProjectsGrid.tsx (#projects)"]
    ProjectsGrid --> ModalFromGrid["MODAL-01 · ProjectGalleryModal.tsx"]
    HomePage --> TechStack["HOME-05 · TechStack.tsx"]
    HomePage --> Contact["HOME-06 · Contact.tsx (#contact)"]

    DetailPage --> DetailNav["PROJ-01 · Barre de navigation fixe"]
    DetailPage --> DetailHeader["PROJ-02 · En-tête fiche projet"]
    DetailPage --> DetailGallery["PROJ-03 · Liste des captures"]
    DetailPage --> DetailNext["PROJ-04 · Lien projet suivant"]
    DetailPage --> ModalFromDetail["MODAL-01 · ProjectGalleryModal.tsx"]

    DataProjects[("src/data/projects.ts")] -.-> Showcase
    DataProjects -.-> ProjectsGrid
    DataProjects -.-> DetailPage
    DataProjects -.-> ModalFromGrid
    DataProjects -.-> ModalFromDetail

    DataConstants[("src/constants.ts")] -.-> Header
    DataConstants -.-> Contact
```

---

## 3. Découpage par zones (identifiants stables)

### Couche globale (toutes les pages)

| ID | Zone | Fichier | Ce qu'elle affiche | Données utilisées | Interactions |
|---|---|---|---|---|---|
| `APP-01` | Fond vagues topographiques | `src/components/BackgroundWaves.tsx` | 60 courbes SVG blanches en dégradé avec filtre `<feGaussianBlur>` + voile sombre `bg-zinc-950/40`. | Générées via `useMemo` (60 chemins). | Parallaxe verticale et `pathLength` liés à `useScroll()` / `scrollYProgress`. |
| `APP-02` | Lignes de grille fixes | `src/App.tsx` (l. 86–93) | 4 filets verticaux (`1px`) dans `max-w-7xl` (`opacity-40`). | Aucune (statique). | Aucune (`pointer-events-none`). |
| `APP-03` | Écran de chargement | `src/components/Loader.tsx` | Barre de progression `0 → 100%`, libellé `Systems Initializing`, puis mot `WELCOME` zoomé à `scale: 150` avec flash blanc. | État local `progress`, `showWelcome`. | Automatique. Masque totalement le contenu (`Header` + `Routes`) tant que `loading === true`. |
| `GLOBAL-01` | Barre de navigation principale | `src/components/Header.tsx` | Mention `Portfolio — 2026` (`md+`), email centré, liens `About Me`, `Works`, `Contact` (`md+`) en `mix-blend-difference`. | `CONTACT_INFO.email` (`src/constants.ts`), tableau `navItems` local. | Lien email → `/`. Liens ancres → `/#about`, `/#works`, `/#contact`. **Aucun menu mobile** (`nav` masqué sous `md:`). Présent aussi par-dessus `PROJ-01` sur `/project/:id` (superposition visuelle potentielle — **À confirmer** à l'écran). |

### Page Accueil (`/`)

| ID | Zone | Fichier | Ce qu'elle affiche | Données utilisées | Interactions |
|---|---|---|---|---|---|
| `HOME-01` | Hero | `src/components/Hero.tsx` | Colonne gauche : bloc code décoratif (`lg+`), titre `MESSANGA MIKE`, sous-titre rôles. Centre : portrait `/image.png` dans cadre vitré + 2 anneaux rotatifs + badge `BIO_AUTH: OK` (`lg+`). Droite (`md+`) : `System.Status(Online)`, texte d'accroche, `COORD: 51.5074 N, 0.1278 W` (coordonnées Londres, **À confirmer** si voulues), `TIMESTAMP: 2026_V3`. 9 icônes/blocs flottants. | Statique en dur + `/public/image.png`. | Parallaxe GSAP `ScrollTrigger` au scroll ; survol du portrait (`grayscale → couleur`, zoom léger). |
| `HOME-01a` | Illusion optique de fond | `src/components/OpticalIllusion.tsx` | Cercle pointillé `800px`, 2 grilles rotatives (48 + 36 `div`), halo bleu pulsant, vignette radiale. | Aucune (statique). | Rotations et pulsation infinies (`motion`), `pointer-events-none`. |
| `HOME-02` | Mission / À propos (`#about`) | `src/components/About.tsx` | Tag `[ 01 — Mission ]`, titre à gauche ; présentation `Fullstack Engineer & DevOps Specialist` et 2 blocs (`Architectural Focus`, `Operational Philosophy`) à droite ; 3 icônes et 2 lignes verticales parallaxes. | Statique en dur. | Révélation textuelle au scroll, parallaxe d'icônes, rétrécissement + `blur(12px)` de sortie via GSAP `ScrollTrigger`. |
| `HOME-03` | Selected Works épinglé (`#works`) | `src/components/Showcase.tsx` | Titre `SELECTED WORKS`, grande icône `Code2` qui zoome, 5 icônes flottantes, fausse fenêtre macOS (`portfolio.v3.prod`) contenant les projets en vedette (`Scolia`, `Bensikin`, `MBIO-BACK-OFFICE`). | `getShowcaseProjects()` (`src/data/projects.ts`). | Section épinglée (`pin: true`, `end: '+=400%'`). Le scroll fait défiler le contenu de la fenêtre (`y: -1000`). Clic sur un projet → `/project/:id`. |
| `HOME-04` | Grille Archive des projets (`#projects`) | `src/components/ProjectsGrid.tsx` | Tag `[ Projets — Archive ]`, titre `ALL PROJECTS`, filtres (`Tous`, `Web`, `Mobile`, `Drone`), grille responsive (1 / 2 / 3 colonnes) de 9 cartes : couverture, badges type, compteur `N img`, titre, description courte, tags technologies, boutons `Galerie`, `Fiche`, et `Voir le projet` si `url` existe. | `PROJECTS` (`src/data/projects.ts`). | Filtrage local par type (`useState`). Clic sur couverture ou `Galerie` → ouvre `MODAL-01`. Clic `Fiche` → `/project/:id`. Clic `Voir le projet` → nouvel onglet (`noopener noreferrer`). |
| `HOME-05` | Tech Stack | `src/components/TechStack.tsx` | Tag `[ 02 — Arsenal ]`, titre `TECH STACK`, grille 2 / 4 / 6 colonnes de 12 cartes (React, Three.js, Next.js, GSAP, Framer, Node.js, Postgres, Go, TypeScript, Github, Laravel, Shell) avec bandeau `LIVE_CORE / ID_xx` au survol. | Tableau `techs` codé en dur dans le composant (n'est pas dans `src/data/`). | Apparition échelonnée au scroll (`once: true`), puis battement infini aléatoire (`opacity`, `scale`, `y`, `rotate`) sur chaque icône. |
| `HOME-06` | Contact & Footer (`#contact`) | `src/components/Contact.tsx` | Tag `[ 03 — Connection ]`, titre `LET'S BUILD SOMETHING BOLD.`, 3 champs (`YOUR NAME`, `YOUR EMAIL`, `MESSAGE`), bouton `SEND INQUIRY`, footer de 4 liens sociaux. | `SOCIAL_LINKS` (`src/constants.ts`). | Liens sociaux externes (`target="_blank" rel="noopener noreferrer"`). **Le formulaire n'a aucun `onSubmit`, aucun état et le bouton `SEND INQUIRY` est hors du `<form>`** (inactif). |

### Page Détail Projet (`/project/:id`)

| ID | Zone | Fichier | Ce qu'elle affiche | Données utilisées | Interactions |
|---|---|---|---|---|---|
| `PROJ-01` | Navigation fiche | `src/pages/ProjectDetail.tsx` (l. 44–56) | Lien `Retour aux projets` (`/#projects`) et libellé `Portfolio — Project Analysis` (`sm+`). | Statique. | Retour vers `/#projects`. *(Note : coexiste avec `GLOBAL-01` qui est aussi fixé en haut de la page.)* |
| `PROJ-02` | En-tête projet | `src/pages/ProjectDetail.tsx` (l. 59–106) | Badge `[ Case Study ]`, types (`Web` / `Mobile` / `Drone`), titre `h1`, description complète, tags technologies, bouton `Voir le projet` si `project.url` existe. | `getProjectById(id)` (`src/data/projects.ts`). | Lien externe optionnel (`target="_blank" rel="noopener noreferrer"`). |
| `PROJ-03` | Galerie verticale | `src/pages/ProjectDetail.tsx` (l. 109–158) | Liste verticale des captures triées numériquement (`IMG_01`, label optionnel). Format portrait géré sans recadrage (`object-contain`, `max-h-[75vh]`). Sinon message `Captures en attente`. | `sortImagesNumerically(project.images)`. | Clic sur une capture → ouvre `MODAL-01` à l'index correspondant. |
| `PROJ-04` | Navigation projet suivant | `src/pages/ProjectDetail.tsx` (l. 160–175) | Libellé `Projet suivant` + titre du projet suivant dans `PROJECTS` (boucle circulaire). | `PROJECTS`. | Lien vers `/project/${nextProject.id}` (remonte en haut via `window.scrollTo`). |

### Composant modal partagé

| ID | Zone | Fichier | Ce qu'elle affiche | Données utilisées | Interactions |
|---|---|---|---|---|---|
| `MODAL-01` | Lightbox galerie | `src/components/ProjectGalleryModal.tsx` | Modale plein écran (`z-50`) : en-tête (titre, types, compteur `01 / XX`, bouton `Voir le projet` conditionnel, fermer), image centrale en `object-contain`, flèches gauche/droite (desktop + barre mobile), bandeau de miniatures défilables horizontalement. | `project` passé en prop (`sortImagesNumerically`), état local `currentIndex`. | Clic backdrop / bouton `X` / `Échap` : ferme. Flèches clavier / boutons / balayage tactile (`seuil 50px`) : image préc./suiv. Clic miniature : accès direct. Bloque `body.style.overflow` et porte `data-lenis-prevent`. |

---

## 4. Styles communs (`src/index.css` et classes Tailwind)

### Couleurs
| Token / Classe | Valeur | Usage |
|---|---|---|
| `--color-brand-900` / `bg-zinc-950` | `#09090b` | Fond principal, overlays |
| `--color-brand-800` / `bg-zinc-900` | `#18181b` | Cartes, fenêtre desktop, modale |
| `--color-brand-700` / `border-zinc-800` / `zinc-700` | `#27272a` | Bordures de boutons et cartes |
| Texte principal | `#f8fafc` / `text-white` | Titres, actions actives |
| Texte secondaire | `text-zinc-300`, `text-zinc-400`, `text-zinc-500`, `text-zinc-600` | Corps, métadonnées, labels mono |
| Bordure de base (`*`) | `border-white/5` | Règle globale `@layer base` |
| Accents ponctuels | `blue-500/400`, `emerald-500`, `purple-400`, `red-500` + `accentColor` des cartes (`blue-900`, `sky-900`, `amber-950`, `emerald-950`, `stone-800`, `zinc-900`, `slate-800`, `purple-900`) | Statuts, lueurs, fonds d'images de projets |

### Typographies
| Token | Police | Chargement |
|---|---|---|
| `--font-sans` | `"Inter", ui-sans-serif, system-ui, sans-serif` | `@import url(...)` Google Fonts dans `src/index.css` (`ital,wght@0,100..900;1,100..900`) |
| `--font-mono` | `"JetBrains Mono", ui-monospace, SFMono-Regular, monospace` | `@import url(...)` Google Fonts dans `src/index.css` (`ital,wght@0,100..800;1,100..800`) |

- Hiérarchie récurrente : étiquettes techniques en `text-[10px]` (ou `text-[9px]`/`[7px]`) `font-mono uppercase tracking-widest` à `tracking-[0.5em]` ; titres display `text-4xl` à `text-9xl font-bold tracking-tighter` ; corps `font-light leading-relaxed`.

### Espacements & grilles
- Conteneur principal : `max-w-7xl mx-auto` (`max-w-5xl` pour la fenêtre `Showcase` et `Contact`).
- Quadrillage de fond CSS sur `body` : `80px × 80px` (`rgba(255,255,255,0.01)`).
- Padding horizontal courant : `px-6 sm:px-8` (ou `px-8` fixe sur `Header`, `Hero`, `About`, `TechStack`, `Contact`).
- Rythme vertical des sections : `py-28` (`ProjectsGrid`), `py-32` (`TechStack`), `py-40` (`About`), `min-h-screen` / `h-screen` (`Hero`, `Showcase`, `Contact`).

### Effets CSS personnalisés (`src/index.css`)
- `.neon-glow` / `.neon-glow-blue` : `brightness(1.8)` + 3 `drop-shadow()` empilés (12px, 35px, 80px).
- `.float-slow` (8s) / `.float-medium` (5s) : keyframes `float` + `brightness(1.5)`.
- `.bg-radial-vignette` : vignette radiale vers `#09090b`.
- Classes définies mais **non utilisées** dans `src/` : `.text-reveal`, `.topo-wave`, `.neon-line-v`, `.neon-line-h`.

### Points de rupture Tailwind réellement utilisés dans `src/`
| Préfixe | Largeur min | Occurrences | Exemples |
|---|---|---|---|
| Base (mobile) | `0px` | — | Grilles 1 col (`ProjectsGrid`, `Hero`, `Contact`), 2 col (`TechStack`), navigation mobile absente |
| `sm:` | `640px` | 20 | Padding `px-8`, tailles titres, boutons flèches `MODAL-01` |
| `md:` | `768px` | 31 | Affichage `Header` nav, 3 col `Hero`, 2 col `ProjectsGrid`, 4 col `TechStack`, 2 col `Contact` |
| `lg:` | `1024px` | 8 | 3 col `ProjectsGrid`, 6 col `TechStack`, blocs code `Hero`, badge `BIO_AUTH` |
| `xl:` / `2xl:` | — | 0 | Non utilisés |

---

## 5. Problèmes de performance visibles dans le code (classés par impact)

> Aucune mesure runtime n'est inventée ; les poids de fichiers et de bundle proviennent directement de `public/` et `dist/` (`vite build`).

### Impact critique / élevé
1. **Images non compressées, très lourdes et dupliquées (`public/` = 23 Mo)**
   - Fichiers les plus lourds :
     - `public/projects/drone/D3.png` : **3,9 Mo** (utilisée comme **couverture** de la carte `Projet drone` dans `HOME-04`).
     - `public/projects/beauty/b3.png` (**1,3 Mo**), `b1.png` (**1,1 Mo**, couverture), `b4.png` (**1,1 Mo**), `b2.png` (**963 Ko**).
     - `public/projects/kyra/c1.png` (**1,1 Mo**, couverture), `c3.png` (**568 Ko**).
     - `public/projects/web-eta/p1.png` (**637 Ko**).
     - `public/projects/scolia/1.png` (**520 Ko**, couverture) et `public/projects/bensikin/a20.png` (**518 Ko**).
   - **20 fichiers dupliqués octet pour octet (3,59 Mo)** entre `public/` (`1.png–15.png`, `20.png–24.png`) et `public/projects/` (`scolia/`, `bensikin/a20–a24.png`).
   - `public/favicon.ico` pèse **240 Ko** (et n'est même pas lié dans `index.html`).
   - Aucune version WebP/AVIF, aucun `srcset`/`sizes`, aucune miniature dédiée : dans `MODAL-01` (`ProjectGalleryModal.tsx`), chaque miniature `56×80px` télécharge l'image pleine résolution (ex. `D3.png` 3,9 Mo).
   - *Effet réel sur mobile / réseau lent :* **À confirmer** par test Lighthouse/DevTools.

2. **Écran de chargement artificiel bloquant le montage de l'application (`src/components/Loader.tsx`, `src/App.tsx`)**
   - `loading` démarre à `true` : tant que le `setInterval` (incrément aléatoire 1–5 toutes les 40 ms) + `setTimeout` (400 ms) + animation `WELCOME` (2 s à `scale: 150` avec flash blanc et `.neon-glow`) ne sont pas terminés, ni `Header`, ni `Hero`, ni `/project/:id` ne sont montés.
   - Le `setTimeout` de `Loader.tsx` (l. 17) n'est pas annulé dans le cleanup.
   - Se rejoue aussi sur un accès direct à `/project/:id`.

3. **Double boucle `Lenis.raf()` et absence de nettoyage (`src/App.tsx`, l. 69–82)**
   - `lenis.raf()` est exécuté **deux fois par frame** : une fois dans une boucle `requestAnimationFrame(raf)` jamais annulée, et une seconde fois dans `gsap.ticker.add(...)` jamais retiré.
   - Le cleanup n'appelle ni `cancelAnimationFrame`, ni `gsap.ticker.remove`, ni `lenis.off('scroll', ScrollTrigger.update)`.

4. **Filtre SVG Gaussian Blur animé sur 60 chemins au scroll (`src/components/BackgroundWaves.tsx`)**
   - 60 `<motion.path>` portent `filter="url(#glow)"` (`feGaussianBlur`) avec `y` et `pathLength` recalculés sur toute la hauteur du scroll.
   - Appelle `useTransform` via `getScrollY(i)` à l'intérieur de `.map()` (fragile vis-à-vis des règles des Hooks React si la taille de `lines` change).
   - *Coût GPU/CPU réel :* **À confirmer** via le panneau Performance.

### Impact moyen
5. **Bundle JS unique non découpé (`dist/assets/index-B1KAsOHV.js` = 599 Ko)**
   - `ProjectDetail`, `ProjectsGrid` et `ProjectGalleryModal` sont importés statiquement (pas de `React.lazy` / `Suspense`).
   - `gsap`, `motion`, `lenis`, `react-router-dom` et `lucide-react` sont tous chargés dès `/`.
   - `dist/assets/index-BBeS-E2S.css` = **55 Ko**.
   - Présence de `public/assets/aistudio/` copié dans `dist/assets/aistudio/`.

6. **Multiples animations continues et filtres `blur` / `drop-shadow` lourds**
   - `src/components/OpticalIllusion.tsx` : 84 `<div>` (`48 + 36`) avec bordures sub-pixel dans 2 conteneurs en rotation infinie + halo `blur-[100px]` pulsant, toujours actifs même hors écran.
   - `src/components/Hero.tsx` : `backdrop-blur-3xl`, `backdrop-blur-xl`, `blur-[120px]`, `blur-[150px]`, 2 anneaux en rotation infinie, `neon-glow` / `neon-glow-blue` (3 `drop-shadow` jusqu'à 80px).
   - `src/components/About.tsx` : `filter: blur(12px)` scrubbé sur tout le bloc de contenu pendant le scroll.
   - `src/components/TechStack.tsx` : 12 tweens GSAP infinis (`opacity`, `scale`, `y`, `rotate`) + `drop-shadow(0 0 10px currentColor)` sur chaque icône.
   - `src/components/Showcase.tsx` : 5 icônes flottantes avec `neon-glow` animées en parallaxe.
   - Aucune prise en compte de `prefers-reduced-motion` dans le CSS/JS.

7. **Chargement des polices Google bloquant et surdimensionné (`src/index.css`, l. 1)**
   - Utilise `@import url(...)` dans le CSS au lieu de `<link rel="preconnect">` + `<link rel="stylesheet">` dans `index.html` (chaîne de requêtes bloquante).
   - Charge les plages variables complètes (`100..900` italic+normal pour `Inter`, `100..800` italic+normal pour `JetBrains Mono`) ; les graisses réellement nécessaires restent **À confirmer**.

### Impact faible / hygiène code
8. **`loading="lazy"` sur l'image active de `MODAL-01` (`src/components/ProjectGalleryModal.tsx`)** : l'image actuellement affichée dans la modale pourrait être chargée en mode eager pour éviter tout délai d'ouverture.
9. **Portrait `HOME-01` sans `width` / `height` ni `fetchPriority="high"` (`src/components/Hero.tsx`)** : l'image `/image.png` (`467×534`) est au-dessus de la ligne de flottaison mais n'indique pas ses dimensions explicites.
10. **Dépendances & code inutilisés** : `src/lib/utils.ts`, imports `useRef` (`App.tsx`), `useEffect`/`gsap`/`ScrollTrigger` (`Contact.tsx`), `Zap` (`About.tsx`), `vite.config.ts` `define` de `GEMINI_API_KEY` inutilisé côté client, classes CSS mortes (`.text-reveal`, `.topo-wave`, `.neon-line-v`, `.neon-line-h`), `public/b3.jpeg` non référencé.
11. **Bugs fonctionnels mineurs relevés en lecture** :
    - `HOME-06` (`Contact.tsx`) : bouton `SEND INQUIRY` hors du `<form>`, aucune soumission ni feedback, lecture directe de `window.innerWidth < 768` au render.
    - `GLOBAL-01` + `PROJ-01` : les deux headers fixes (`Header.tsx` et la `<nav>` de `ProjectDetail.tsx`) sont tous deux rendus sur `/project/:id` (**À confirmer** visuellement).
    - `index.html` : `lang="en"` alors que le contenu des projets est en français ; `<link rel="icon">` manquant.

---

## 6. Questions avant toute modification

1. **Navigation & superposition (`GLOBAL-01` / `PROJ-01`)** : souhaitez-vous masquer `Header` (`GLOBAL-01`) sur `/project/:id` pour ne garder que `PROJ-01`, et faut-il ajouter un menu mobile sous `md:` ?
2. **Écran de chargement (`APP-03`)** : voulez-vous le raccourcir fortement, le sauter sur `/project/:id` (voire ne l'afficher qu'une fois par session), ou le supprimer pour un affichage immédiat ?
3. **Images & doublons (`public/`)** :
   - Souhaitez-vous que je supprime les 20 doublons de `public/` (`1–15.png` en redondance avec `scolia/`) et que je bascule `MBIO-BACK-OFFICE` sur `/projects/bensikin/a20..a24.png` (ou bien fusionner les deux fiches) ?
   - Faut-il ajouter `public/b3.jpeg` à la galerie de **NjangiPay** ?
   - Avez-vous besoin de garder `public/assets/aistudio/` ?
   - Voulez-vous convertir les PNG lourds (notamment `D3.png`, `b1–b4.png`, `c1/c3.png`, `p1.png`) en WebP compressés ?
4. **Identité / textes (`HOME-01`, `HOME-05`, `index.html`)** :
   - Les coordonnées `51.5074 N, 0.1278 W` (Londres) dans `HOME-01` sont-elles intentionnelles ou à remplacer ?
   - Quelles sont les **technologies exactes** de chaque projet dans `src/data/projects.ts` (pour remplacer « À compléter ») et les 12 entrées de `HOME-05` sont-elles toutes à jour ?
   - Souhaitez-vous uniformiser la langue (`fr` ou `en` / bilingue) entre `index.html`, `Hero`, `About`, `Contact` et les fiches projets ?
5. **Formulaire de contact (`HOME-06`)** : doit-il ouvrir un `mailto:` / WhatsApp avec les champs préremplis, ou appeler un service externe (à préciser) ?
6. **Priorités d'optimisation** : par quelles zones souhaitez-vous commencer (ex. `APP-01` / `APP-03` / double boucle `Lenis` dans `App.tsx`, compression images `public/projects/`, ou découpage `React.lazy`) ?

*En attente de votre validation sur cette cartographie et de vos réponses avant toute modification.*
