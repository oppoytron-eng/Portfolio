export type ProjectCategory = 'Web' | 'Mobile' | 'Drone';

export interface ProjectImage {
  /** Chemin public vers l'image (ex: "/projects/scolia/1.png") */
  src: string;
  /** Texte alternatif descriptif */
  alt: string;
  /** Permet de forcer le format portrait (mobile) pour éviter tout recadrage */
  orientation?: 'landscape' | 'portrait';
  /** Étiquette optionnelle affichée dans la galerie (ex: "Web", "Mobile") */
  label?: string;
}

export interface Project {
  id: string;
  /** Anciens identifiants acceptés dans /project/:id */
  aliases?: string[];
  title: string;
  shortDescription: string;
  description: string;
  types: ProjectCategory[];
  /** Uniquement les technologies confirmées par le code ou les captures ; sinon "À compléter" */
  technologies: string[];
  /** Lien externe réel. Si absent, aucun bouton "Voir le projet" n'est affiché */
  url?: string;
  /** Image de couverture réelle */
  coverImage?: string;
  coverOrientation?: 'landscape' | 'portrait';
  /** Classe de fond Tailwind cohérente avec le Showcase existant */
  accentColor: string;
  /** Captures d'écran du projet, triées dans l'ordre numérique naturel */
  images: ProjectImage[];
  /** Note optionnelle sur les fichiers ou informations à compléter */
  pendingAssetsNote?: string;
  /** Indique si le projet apparaît dans la fenêtre desktop animée (Showcase) */
  featuredInShowcase?: boolean;
}

/**
 * Trie les images dans l'ordre numérique naturel (1, 2, ... 10) plutôt qu'alphabétique.
 */
export function sortImagesNumerically(images: ProjectImage[]): ProjectImage[] {
  return [...images].sort((a, b) => {
    const fileA = a.src.split('/').pop() ?? a.src;
    const fileB = b.src.split('/').pop() ?? b.src;
    return fileA.localeCompare(fileB, undefined, { numeric: true, sensitivity: 'base' });
  });
}

const scoliaImages: ProjectImage[] = sortImagesNumerically(
  Array.from({ length: 15 }, (_, i) => ({
    src: `/projects/scolia/${i + 1}.webp`,
    alt: `Scolia (CarteSchool) — screenshot ${i + 1}`,
    orientation: 'landscape',
    label: 'Web',
  }))
);

const bensikinImages: ProjectImage[] = sortImagesNumerically([
  ...Array.from({ length: 5 }, (_, i) => ({
    src: `/projects/bensikin/k${i + 1}.webp`,
    alt: `Bensikin Admin — web admin interface ${i + 1}`,
    orientation: 'landscape' as const,
    label: 'Web Admin',
  })),
  ...Array.from({ length: 5 }, (_, i) => ({
    src: `/projects/bensikin/a${20 + i}.webp`,
    alt: `Bensikin Back-office — admin view ${20 + i}`,
    orientation: 'landscape' as const,
    label: 'Back-office',
  })),
  {
    src: '/projects/bensikin/bs.webp',
    alt: "Bensikin Mobile — login screen",
    orientation: 'portrait' as const,
    label: 'Mobile',
  },
  ...Array.from({ length: 6 }, (_, i) => ({
    src: `/projects/bensikin/bs${i + 1}.webp`,
    alt: `Bensikin Mobile — screenshot ${i + 1}`,
    orientation: 'portrait' as const,
    label: 'Mobile',
  })),
]);

const connectlyImages: ProjectImage[] = sortImagesNumerically(
  Array.from({ length: 6 }, (_, i) => ({
    src: `/projects/web-eta/p${i + 1}.webp`,
    alt: `Connectly — screenshot ${i + 1}`,
    orientation: 'landscape',
    label: 'Web',
  }))
);

const auraImages: ProjectImage[] = sortImagesNumerically(
  Array.from({ length: 4 }, (_, i) => ({
    src: `/projects/beauty/b${i + 1}.webp`,
    alt: `L'Officine L'AURA — screenshot ${i + 1}`,
    orientation: 'landscape',
    label: 'Web',
  }))
);

const kyraImages: ProjectImage[] = sortImagesNumerically(
  Array.from({ length: 4 }, (_, i) => ({
    src: `/projects/kyra/c${i + 1}.webp`,
    alt: `Kyra (Kayla Italian Store) — screenshot ${i + 1}`,
    orientation: 'landscape',
    label: 'Web',
  }))
);

const njangiImages: ProjectImage[] = sortImagesNumerically([
  {
    src: '/projects/njangi/n_m.webp',
    alt: 'NjangiPay Mobile — loan fund',
    orientation: 'portrait',
    label: 'Mobile',
  },
  {
    src: '/projects/njangi/n_m1.webp',
    alt: 'NjangiPay Mobile — mobile screenshot 1',
    orientation: 'portrait',
    label: 'Mobile',
  },
  {
    src: '/projects/njangi/n_m2.webp',
    alt: 'NjangiPay Mobile — mobile screenshot 2',
    orientation: 'portrait',
    label: 'Mobile',
  },
  {
    src: '/projects/njangi/n_w.webp',
    alt: 'NjangiPay Web — main dashboard',
    orientation: 'landscape',
    label: 'Web',
  },
  {
    src: '/projects/njangi/n_w1.webp',
    alt: 'NjangiPay Web — web screenshot 1',
    orientation: 'landscape',
    label: 'Web',
  },
  {
    src: '/projects/njangi/n_w2.webp',
    alt: 'NjangiPay Web — web screenshot 2',
    orientation: 'landscape',
    label: 'Web',
  },
  {
    src: '/projects/njangi/n_w3.webp',
    alt: 'NjangiPay Web — web screenshot 3',
    orientation: 'landscape',
    label: 'Web',
  },
]);

const droneImages: ProjectImage[] = sortImagesNumerically(
  Array.from({ length: 4 }, (_, i) => ({
    src: `/projects/drone/D${i + 1}.webp`,
    alt: `Drone project — simulation screenshot ${i + 1}`,
    orientation: 'landscape',
    label: 'Simulation',
  }))
);

const kmerfarmImages: ProjectImage[] = sortImagesNumerically(
  Array.from({ length: 8 }, (_, i) => ({
    src: `/projects/kmerfarm/f${i + 1}.webp`,
    alt: `Kmerfarm — screenshot ${i + 1}`,
    orientation: 'landscape',
    label: 'Web',
  }))
);

const mbioImages: ProjectImage[] = sortImagesNumerically(
  Array.from({ length: 5 }, (_, i) => ({
    src: `/projects/bensikin/a${20 + i}.webp`,
    alt: `MBIO-BACK-OFFICE — screenshot ${i + 1}`,
    orientation: 'landscape',
    label: 'Web',
  }))
);

/**
 * Source unique et typée de tous les projets du portfolio.
 */
export const PROJECTS: Project[] = [
  {
    id: 'carteschool',
    aliases: ['scolia'],
    title: 'Scolia (CarteSchool)',
    shortDescription:
      "School ID card management: photo capture, validation, QR codes and print-ready PDF generation.",
    description:
      "Web platform for school ID cards, covering schools, classes, students and multi-role users (Admin, Principal, Supervisor, Operator), with photo capture and validation, QR code generation, per-class print job tracking and notifications.",
    types: ['Web'],
    technologies: ['Web', 'PDF & QR'],
    url: 'https://scolia.services-ztf.com/login',
    coverImage: '/projects/scolia/1.webp',
    coverOrientation: 'landscape',
    accentColor: 'bg-blue-900',
    images: scoliaImages,
    featuredInShowcase: true,
  },
  {
    id: 'bensikin',
    title: 'Bensikin',
    shortDescription:
      "Motorcycle taxi platform combining a web admin back-office and a driver/customer mobile app.",
    description:
      "Complete motorcycle taxi ecosystem: web admin panel (dashboard, rides, drivers, KYC, customers, finances, notifications, settings, audit) and mobile app (login, online availability, map, daily performance, missions, wallet and documents).",
    types: ['Web', 'Mobile'],
    technologies: ['Web & Mobile', 'Real time'],
    url: 'https://bensikin.services-ztf.com/admin/login',
    coverImage: '/projects/bensikin/k2.webp',
    coverOrientation: 'landscape',
    accentColor: 'bg-sky-900',
    images: bensikinImages,
    featuredInShowcase: true,
  },
  {
    id: 'njangi',
    title: 'NjangiPay (Njangi)',
    shortDescription:
      "Tontine and loan fund management on web and mobile: contributions, meetings, treasury and member tracking.",
    description:
      "Web and mobile app for tontines and associations: treasury dashboard in FCFA, members and guarantors, internal rules, meetings and rounds, Mobile Money contributions, loan fund with board approval and repayment tracking, emergency fund and general ledger.",
    types: ['Web', 'Mobile'],
    technologies: ['Fintech', 'Web & Mobile'],
    coverImage: '/projects/njangi/n_w.webp',
    coverOrientation: 'landscape',
    accentColor: 'bg-amber-950',
    images: njangiImages,
  },
  {
    id: 'kmerfarm',
    title: 'Kmerfarm',
    shortDescription:
      "Agricultural e-commerce platform in Cameroon: livestock, seeds, animal feed, equipment and Mobile Money payment.",
    description:
      "Marketplace for farmers and breeders in Cameroon: category catalogue, search, cart, pickup point delivery and checkout with Orange Money and MTN Mobile Money.",
    types: ['Web'],
    technologies: ['E-commerce', 'Mobile Money'],
    coverImage: '/projects/kmerfarm/f1.webp',
    coverOrientation: 'landscape',
    accentColor: 'bg-emerald-950',
    images: kmerfarmImages,
  },
  {
    id: 'connectly',
    aliases: ['web-eta'],
    title: 'Connectly',
    shortDescription:
      "Team and community messaging web app with groups, conversations and a demo mode.",
    description:
      "Web messaging interface with user login (and demo mode), Messages, Notifications, Profile and Settings, plus management of public groups, open conversations, people and invitations.",
    types: ['Web'],
    technologies: ['Messaging', 'Web'],
    url: 'https://web-eta-two-94.vercel.app/',
    coverImage: '/projects/web-eta/p2.webp',
    coverOrientation: 'landscape',
    accentColor: 'bg-stone-800',
    images: connectlyImages,
  },
  {
    id: 'beauty-aura',
    aliases: ['beauty-liard'],
    title: "L'Officine L'AURA",
    shortDescription:
      "Showcase site and configurator for made-to-measure botanical skincare (custom serum).",
    description:
      "Cosmetics web experience built around custom formulation: editorial presentation, access to diagnostics and formulas, and an interactive workshop to adjust active ingredient concentrations.",
    types: ['Web'],
    technologies: ['Configurator', 'Web'],
    url: 'https://beauty-liard-one.vercel.app/#hero',
    coverImage: '/projects/beauty/b1.webp',
    coverOrientation: 'landscape',
    accentColor: 'bg-emerald-950',
    images: auraImages,
  },
  {
    id: 'kyra',
    title: 'Kyra (Kayla Italian Store)',
    shortDescription:
      "Online storefront for premium Italian ready-to-wear and leather goods, with brand filtering and WhatsApp ordering.",
    description:
      "Website for a fashion boutique in Awae, Yaoundé: items imported from Europe, catalogue filtered by house and brand, direct booking via WhatsApp and delivery information.",
    types: ['Web'],
    technologies: ['E-commerce', 'WhatsApp'],
    url: 'https://kyra-website-rose.vercel.app/',
    coverImage: '/projects/kyra/c1.webp',
    coverOrientation: 'landscape',
    accentColor: 'bg-zinc-900',
    images: kyraImages,
  },
  {
    id: 'drone-project',
    title: 'Drone project',
    shortDescription:
      "Drone flight and fleet simulation in Gazebo, with PX4 control and telemetry through QGroundControl.",
    description:
      "Multicopter simulations (x500_mono_cam model and a swarm of five X3 drones) in Gazebo, with map tracking, takeoff and flight status and telemetry in QGroundControl (PX4 Autopilot).",
    types: ['Drone'],
    technologies: ['Gazebo', 'PX4 Autopilot', 'QGroundControl'],
    coverImage: '/projects/drone/D3.webp',
    coverOrientation: 'landscape',
    accentColor: 'bg-slate-800',
    images: droneImages,
  },
  // Projets existants conservés pour ne rien supprimer
  {
    id: 'mbio-back-office',
    title: 'MBIO-BACK-OFFICE',
    shortDescription:
      "Admin dashboard to track drivers, customers, rides and revenue in real time.",
    description:
      "Administration back-office: summary dashboard (drivers online and offline, customers, rides, revenue in FCFA, notifications, active sessions) and management of customers, rides, drivers, finances, roles and settings.",
    types: ['Web'],
    technologies: ['Dashboard', 'Real time'],
    coverImage: '/projects/bensikin/a24.webp',
    coverOrientation: 'landscape',
    accentColor: 'bg-purple-900',
    images: mbioImages,
    featuredInShowcase: true,
  },
];

export function getProjectById(id: string | undefined): Project | undefined {
  if (!id) return undefined;
  return PROJECTS.find((p) => p.id === id || p.aliases?.includes(id));
}

export function getShowcaseProjects(): Project[] {
  return PROJECTS.filter((p) => p.featuredInShowcase && p.coverImage);
}
