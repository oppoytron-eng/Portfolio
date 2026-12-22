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

const bensikinImages: ProjectImage[] = [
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
];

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
      "Create school ID cards: take photos, validate them, add QR codes and export print-ready PDFs.",
    description:
      "A web platform to produce school ID cards. It manages schools, classes and students, with four user roles (Admin, Principal, Supervisor, Operator). Users capture and validate photos, generate QR codes, track print jobs for each class and receive notifications.",
    types: ['Web'],
    technologies: ['QR Code', 'PDF'],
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
      "A motorcycle taxi platform with a web back-office and a mobile app for drivers and customers.",
    description:
      "A complete motorcycle taxi service. The web admin panel manages rides, drivers, identity checks (KYC), customers, finances, notifications, settings and audit logs. The mobile app covers login, online availability, map, daily performance, missions, wallet and documents.",
    types: ['Web', 'Mobile'],
    technologies: ['À compléter'],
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
      "Manage tontines and loans on web and mobile: contributions, meetings, treasury and members.",
    description:
      "A web and mobile app for tontines and associations. It tracks members and guarantors, internal rules, meetings, rounds and Mobile Money contributions. It also handles the loan fund (board approval and repayments), the emergency fund, the general ledger and a treasury dashboard in FCFA.",
    types: ['Web', 'Mobile'],
    technologies: ['Mobile Money'],
    coverImage: '/projects/njangi/n_w.webp',
    coverOrientation: 'landscape',
    accentColor: 'bg-amber-950',
    images: njangiImages,
  },
  {
    id: 'kmerfarm',
    title: 'Kmerfarm',
    shortDescription:
      "An online agricultural store in Cameroon: livestock, seeds, animal feed and equipment, paid by Mobile Money.",
    description:
      "A marketplace for farmers and breeders in Cameroon. Buyers browse categories, search products, fill a cart, choose a pickup point and pay with Orange Money or MTN Mobile Money.",
    types: ['Web'],
    technologies: ['Orange Money', 'MTN Mobile Money'],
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
      "A web messaging app for teams and communities, with groups, chats and a demo mode.",
    description:
      "A web messaging app. Users log in or try the demo mode, then use messages, notifications, profile and settings. They can also manage public groups, open conversations, contacts and invitations.",
    types: ['Web'],
    technologies: ['Vercel'],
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
      "A showcase site with a configurator to create a custom botanical serum.",
    description:
      "A skincare website focused on made-to-measure products. Visitors discover the brand, access skin diagnostics and formulas, and adjust the concentration of active ingredients in an interactive workshop.",
    types: ['Web'],
    technologies: ['Vercel'],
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
      "An online store for premium Italian clothing and leather goods, with brand filters and WhatsApp ordering.",
    description:
      "A website for a fashion boutique in Awae, Yaoundé, selling items imported from Europe. Visitors filter the catalogue by house and brand, reserve items on WhatsApp and check delivery details.",
    types: ['Web'],
    technologies: ['WhatsApp', 'Vercel'],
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
      "Drone and fleet flight simulation in Gazebo, controlled with PX4 and monitored in QGroundControl.",
    description:
      "Multicopter simulations in Gazebo: a single drone with a camera (x500_mono_cam) and a swarm of five X3 drones. PX4 Autopilot controls the flights, and QGroundControl shows the map, takeoff, flight status and telemetry.",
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
      "An admin dashboard to track drivers, customers, rides and revenue in real time.",
    description:
      "An administration back-office. The dashboard shows online and offline drivers, customers, rides, revenue in FCFA, notifications and active sessions. Admins also manage customers, rides, drivers, finances, roles and settings.",
    types: ['Web'],
    technologies: ['À compléter'],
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
