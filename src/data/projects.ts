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
    alt: `Scolia (CarteSchool) — capture d'écran ${i + 1}`,
    orientation: 'landscape',
    label: 'Web',
  }))
);

const bensikinImages: ProjectImage[] = sortImagesNumerically([
  ...Array.from({ length: 5 }, (_, i) => ({
    src: `/projects/bensikin/k${i + 1}.webp`,
    alt: `Bensikin Admin — interface d'administration web ${i + 1}`,
    orientation: 'landscape' as const,
    label: 'Web Admin',
  })),
  ...Array.from({ length: 5 }, (_, i) => ({
    src: `/projects/bensikin/a${20 + i}.webp`,
    alt: `Bensikin Back-office — vue administration ${20 + i}`,
    orientation: 'landscape' as const,
    label: 'Back-office',
  })),
  {
    src: '/projects/bensikin/bs.webp',
    alt: "Bensikin Mobile — écran de connexion",
    orientation: 'portrait' as const,
    label: 'Mobile',
  },
  ...Array.from({ length: 6 }, (_, i) => ({
    src: `/projects/bensikin/bs${i + 1}.webp`,
    alt: `Bensikin Mobile — capture d'écran ${i + 1}`,
    orientation: 'portrait' as const,
    label: 'Mobile',
  })),
]);

const connectlyImages: ProjectImage[] = sortImagesNumerically(
  Array.from({ length: 6 }, (_, i) => ({
    src: `/projects/web-eta/p${i + 1}.webp`,
    alt: `Connectly — capture d'écran ${i + 1}`,
    orientation: 'landscape',
    label: 'Web',
  }))
);

const auraImages: ProjectImage[] = sortImagesNumerically(
  Array.from({ length: 4 }, (_, i) => ({
    src: `/projects/beauty/b${i + 1}.webp`,
    alt: `L'Officine L'AURA — capture d'écran ${i + 1}`,
    orientation: 'landscape',
    label: 'Web',
  }))
);

const kyraImages: ProjectImage[] = sortImagesNumerically(
  Array.from({ length: 4 }, (_, i) => ({
    src: `/projects/kyra/c${i + 1}.webp`,
    alt: `Kyra (Kayla Italian Store) — capture d'écran ${i + 1}`,
    orientation: 'landscape',
    label: 'Web',
  }))
);

const njangiImages: ProjectImage[] = sortImagesNumerically([
  {
    src: '/projects/njangi/n_m.webp',
    alt: 'NjangiPay Mobile — caisse de prêts',
    orientation: 'portrait',
    label: 'Mobile',
  },
  {
    src: '/projects/njangi/n_m1.webp',
    alt: 'NjangiPay Mobile — capture mobile 1',
    orientation: 'portrait',
    label: 'Mobile',
  },
  {
    src: '/projects/njangi/n_m2.webp',
    alt: 'NjangiPay Mobile — capture mobile 2',
    orientation: 'portrait',
    label: 'Mobile',
  },
  {
    src: '/projects/njangi/n_w.webp',
    alt: 'NjangiPay Web — tableau de bord principal',
    orientation: 'landscape',
    label: 'Web',
  },
  {
    src: '/projects/njangi/n_w1.webp',
    alt: 'NjangiPay Web — capture web 1',
    orientation: 'landscape',
    label: 'Web',
  },
  {
    src: '/projects/njangi/n_w2.webp',
    alt: 'NjangiPay Web — capture web 2',
    orientation: 'landscape',
    label: 'Web',
  },
  {
    src: '/projects/njangi/n_w3.webp',
    alt: 'NjangiPay Web — capture web 3',
    orientation: 'landscape',
    label: 'Web',
  },
]);

const droneImages: ProjectImage[] = sortImagesNumerically(
  Array.from({ length: 4 }, (_, i) => ({
    src: `/projects/drone/D${i + 1}.webp`,
    alt: `Projet drone — capture de simulation ${i + 1}`,
    orientation: 'landscape',
    label: 'Simulation',
  }))
);

const kmerfarmImages: ProjectImage[] = sortImagesNumerically(
  Array.from({ length: 8 }, (_, i) => ({
    src: `/projects/kmerfarm/f${i + 1}.webp`,
    alt: `Kmerfarm — capture d'écran ${i + 1}`,
    orientation: 'landscape',
    label: 'Web',
  }))
);

const mbioImages: ProjectImage[] = sortImagesNumerically(
  Array.from({ length: 5 }, (_, i) => ({
    src: `/projects/bensikin/a${20 + i}.webp`,
    alt: `MBIO-BACK-OFFICE — capture d'écran ${i + 1}`,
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
      "Gestion des cartes d'identité scolaires : capture photo, validation, QR codes et génération PDF pour impression.",
    description:
      "Plateforme web de gestion des cartes scolaires permettant l'administration des établissements, des classes, des élèves et des utilisateurs multi-rôles (Admin, Proviseur, Surveillant, Opérateur). Les captures montrent la capture et validation de photos, la génération de QR codes, le suivi des travaux d'impression par classe et les notifications.",
    types: ['Web'],
    technologies: ['À compléter'],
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
      "Plateforme moto-taxi regroupant le back-office d'administration web et l'application mobile chauffeur/client.",
    description:
      "Écosystème complet moto-taxi présenté sur une même fiche : panneau d'administration web BENSIKIN Admin (tableau de bord, courses, chauffeurs, KYC, clients, finances, notifications, paramètres, audit), vues back-office sombres et application mobile (connexion, disponibilité en ligne, carte, performances du jour, missions, portefeuille et documents).",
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
      "Gestion de tontines et caisses de prêts sur web et mobile : cotisations, séances, trésorerie et suivi des membres.",
    description:
      "Application web et mobile dédiée aux tontines et associations : tableau de bord de trésorerie en FCFA, gestion des membres et garants, règlement intérieur, séances et tours, cotisations Mobile Money, caisse de prêts (plafond 3× épargne, approbation du bureau, suivi des remboursements), caisse de secours et grand livre comptable.",
    types: ['Web', 'Mobile'],
    technologies: ['À compléter'],
    coverImage: '/projects/njangi/n_w.webp',
    coverOrientation: 'landscape',
    accentColor: 'bg-amber-950',
    images: njangiImages,
  },
  {
    id: 'kmerfarm',
    title: 'Kmerfarm',
    shortDescription:
      "Plateforme e-commerce agricole au Cameroun : animaux d'élevage, semences, provenderie, équipements et paiement Mobile Money.",
    description:
      "Marketplace agricole dédiée aux agriculteurs et éleveurs du Cameroun. Les captures présentent le catalogue par catégories (animaux d'élevage, semences agricoles, provenderie, équipements), la recherche, le panier, la livraison par point relais et la validation de commande avec paiement Orange Money et MTN Mobile Money.",
    types: ['Web'],
    technologies: ['À compléter'],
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
      "Application web de messagerie d'équipe et communautaire avec groupes, conversations et mode démo.",
    description:
      "Interface web de messagerie permettant la connexion utilisateur (avec mode démo), la navigation entre Messages, Notifications, Profil et Réglages, ainsi que la gestion des groupes publics, conversations ouvertes, personnes et invitations.",
    types: ['Web'],
    technologies: ['À compléter'],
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
      "Site vitrine et configurateur de soins dermatologiques botaniques sur mesure (sérum personnalisé).",
    description:
      "Expérience web cosmétique axée sur la formulation sur mesure : présentation éditoriale, navigation vers les diagnostics et formules, et atelier de synthèse interactif permettant d'ajuster les concentrations d'ingrédients actifs (ex. Céleste Centella, Hyaluronique Pur, Squalane Végétal).",
    types: ['Web'],
    technologies: ['À compléter'],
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
      "Boutique vitrine de prêt-à-porter haut de gamme et maroquinerie d'Italie avec filtrage par maison et commande WhatsApp.",
    description:
      "Site web pour une boutique de mode basée à Yaoundé (Awaé) : mise en avant de pièces importées d'Europe, catalogue filtrable par maisons et marques (Versace Jeans Couture, Valentino, Lancaster, Karl Lagerfeld, etc.), réservation directe via WhatsApp et informations de livraison.",
    types: ['Web'],
    technologies: ['À compléter'],
    url: 'https://kyra-website-rose.vercel.app/',
    coverImage: '/projects/kyra/c1.webp',
    coverOrientation: 'landscape',
    accentColor: 'bg-zinc-900',
    images: kyraImages,
  },
  {
    id: 'drone-project',
    title: 'Projet drone',
    shortDescription:
      "Simulation de vol et de flotte de drones sous Gazebo avec contrôle et télémétrie PX4 via QGroundControl.",
    description:
      "Captures de simulation de drones multicoptères (modèle x500_mono_cam et essaim de cinq drones X3) dans Gazebo, couplées au suivi carte, statut de décollage/vol et télémétrie dans QGroundControl (PX4 Autopilot).",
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
      "Tableau de bord d'administration pour le suivi des chauffeurs, clients, courses et revenus en temps réel.",
    description:
      "Interface back-office d'administration (« MBIO Back Office · Guard Group2 ») affichée sur les captures existantes : tableau de bord synthétique (chauffeurs en ligne/hors ligne, clients, courses, revenus en FCFA, notifications, sessions actives) et sections de gestion des clients, courses, chauffeurs, finances, rôles et paramètres.",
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
