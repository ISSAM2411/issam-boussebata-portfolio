export type ProjectCategory =
  | 'all'
  | 'platforms'
  | 'ecommerce'
  | 'realtime'
  | 'desktop'
  | 'academic';

export interface ProjectGallerySection {
  label: string;
  labelEn: string;
  layout?: 'single' | 'grid';
  images: {
    src: string;
    caption: string;
    captionEn: string;
  }[];
}

export interface PortfolioProject {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  subtitleEn: string;
  location: string;
  year: string;
  status: 'Production' | 'Completed' | 'In Progress';
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  categoryLabelEn: string;
  accentColor: string;
  accentSoft: string;
  role: string;
  roleEn: string;
  client: string;
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  confidential?: boolean;
  heroImages: string[];
  summary: string;
  summaryEn: string;
  challenge: string;
  challengeEn: string;
  solution: string;
  solutionEn: string;
  metrics: { value: string; label: string; labelEn: string }[];
  gallerySections: ProjectGallerySection[];
  featuredInBento?: boolean;
  bentoSpan?: 'full' | 'half';
}

export interface EventItem {
  id: string;
  title: string;
  image: string;
  date?: string;
  dateEn?: string;
}

export const PROFILE = {
  fullName: 'BOUSSEBATA ISSAM',
  firstName: 'ISSAM',
  lastName: 'BOUSSEBATA',
  roleFr: "CTO @ Global Trade Support · Développeur Web, Spécialiste SEO & Ingénieur Informatique",
  roleEn: 'CTO @ Global Trade Support · Web Developer, SEO Specialist & CS Engineer',
  taglineFr:
    "CTO chez Global Trade Support (GTS) · Développeur Web & Spécialiste SEO · Double diplôme Ingénieur d'État & Master en Informatique (ESI Alger) · Ex-Président du CSE",
  taglineEn:
    "CTO at Global Trade Support (GTS) · Web Developer & SEO Specialist · Dual Degree: State Engineer & Master's in Computer Science (ESI Algiers) · Former CSE President",
  bio1Fr:
    "Titulaire d'un double diplôme — Ingénieur d'État en Informatique et Master en Informatique de l'École Nationale Supérieure d'Informatique (ESI Alger) — et actuellement CTO chez Global Trade Support (GTS), je suis Développeur Web & Spécialiste SEO concevant des systèmes complets allant d'interfaces haute fidélité optimisées pour le référencement (React, Next.js, Three.js, GSAP) jusqu'aux architectures backend robustes (Laravel, Node.js, WebSockets, Electron).",
  bio1En:
    "Holding both a State Engineer degree and a Master's degree in Computer Science from the Higher National School of Computer Science (ESI Algiers), and currently serving as CTO at Global Trade Support (GTS), I am a Web Developer & SEO Specialist architecting high-performance, search-optimized web, 3D, real-time, and desktop systems.",
  bio2Fr:
    "Ancien Président du Club Scientifique de l'ESI (CSE), ex-Frontend Developer chez Yalidine El Djazair et Web Developer chez Alias Agency, je combine leadership technique, stratégie SEO, vision produit et rigueur d'ingénierie pour piloter et livrer des plateformes à fort impact.",
  bio2En:
    'Former President of the CSE Club at ESI, previously Frontend Developer at Yalidine El Djazair and Web Developer at Alias Agency, I combine executive technical leadership, technical SEO expertise, and product craft to ship high-impact production platforms.',
  photo: '/legacy/issam.webp',
  location: 'Algiers, Algeria',
  email: 'i.boussebata@gts-algeria.com',
  github: 'https://github.com/ISSAM2411',
  githubHandle: 'github.com/ISSAM2411',
  linkedin: 'https://www.linkedin.com/in/issam-boussebata/',
  linkedinHandle: 'linkedin.com/in/issam-boussebata',
};

export interface TimelineEntry {
  period: string;
  periodEn?: string;
  title: string;
  titleEn: string;
  desc: string;
  descEn: string;
  url?: string;
}

export const TIMELINE: {
  education: TimelineEntry[];
  activities: TimelineEntry[];
  work: TimelineEntry[];
} = {
  education: [
    {
      period: '2025 / 2026',
      title: "Ingénieur d'État & Master en Informatique — ESI Alger",
      titleEn: "State Engineer & Master's Degree in Computer Science — ESI Algiers",
      desc: "Double diplôme obtenu à l'École Nationale Supérieure d'Informatique : Ingénieur d'État en Informatique (SIT) et Master en Sciences Informatiques.",
      descEn: "Graduated with dual degrees from the Higher National School of Computer Science (ESI): State Engineer in Computer Science (SIT) and Master's Degree in Computer Science.",
    },
    {
      period: '2024 / 2025',
      title: '2CS — ESI Alger (Spécialité SIT)',
      titleEn: '2CS — ESI Algiers (Information Systems & Technologies)',
      desc: 'Deuxième année du cycle supérieur à l’École Nationale Supérieure d’Informatique — Systèmes d’Information et Technologies.',
      descEn: 'Second year superior cycle — Information Systems & Technologies specialization.',
    },
    {
      period: '2023 / 2024',
      title: '1CS — ESI Alger',
      titleEn: '1CS — ESI Algiers',
      desc: 'Première année du cycle supérieur en génie logiciel, architecture des systèmes et bases de données.',
      descEn: 'First year superior cycle in software engineering, systems architecture, and databases.',
    },
    {
      period: '2022 / 2023',
      title: '2CP — ESI Alger',
      titleEn: '2CP — ESI Algiers',
      desc: 'Deuxième année de classe préparatoire intégrée en informatique et mathématiques appliquées.',
      descEn: 'Second year preparatory class at Higher National School of Computer Science.',
    },
    {
      period: '2021 / 2022',
      title: '1CP — ESI Alger',
      titleEn: '1CP — ESI Algiers',
      desc: 'Première année de classe préparatoire intégrée.',
      descEn: 'First year preparatory class at ESI.',
    },
    {
      period: '2020 / 2021',
      title: 'Baccalauréat Scientifique',
      titleEn: 'Baccalauréat',
      desc: 'Obtenu avec la mention Très Bien — Moyenne générale : 18.41 / 20.',
      descEn: 'Graduated with 18.41 / 20 average.',
    },
  ],
  activities: [
    {
      period: '2024 / 2025',
      title: 'Président — CSE Club (Club Scientifique de l’ESI)',
      titleEn: 'President — CSE Club (Scientific Club of ESI)',
      desc: 'Direction stratégique, coordination des équipes techniques et pilotage d’événements majeurs (HAICK, DataHack, DevFest, Hack!n).',
      descEn: 'Leading the Scientific Club of ESI, driving technical innovation and flagship national tech events.',
    },
    {
      period: '2023 / 2024',
      title: 'Dev Assistant (CSE) & Marketing Manager (SEC)',
      titleEn: 'Dev Assistant (CSE) & Marketing Manager (SEC)',
      desc: 'Développement des plateformes web événementielles au CSE et gestion de la communication digitale au SEC Club.',
      descEn: 'Development Assistant at CSE Club and Marketing Manager at SEC Club.',
    },
    {
      period: '2022 / 2023',
      title: 'Membre Actif — CSE Club',
      titleEn: 'CSE Club Member',
      desc: 'Intégration du Club Scientifique de l’ESI et participation aux ateliers, hackathons et conférences.',
      descEn: 'Joined the Scientific Club of ESI and contributed to student tech initiatives.',
    },
  ],
  work: [
    {
      period: 'Sept 2026 — Présent',
      periodEn: 'Sept 2026 — Present',
      title: 'CTO (Chief Technology Officer) — Global Trade Support (GTS)',
      titleEn: 'CTO (Chief Technology Officer) — Global Trade Support (GTS)',
      desc: "Direction technique, architecture logicielle et pilotage de l'ensemble des plateformes web, systèmes temps réel, outils desktop et déploiements cloud de Global Trade Support.",
      descEn: 'Leading technology strategy, system architecture, and full-cycle engineering of web platforms, real-time systems, desktop tools, and cloud deployments at Global Trade Support.',
      url: 'https://gts-algeria.com/',
    },
    {
      period: 'Août 2025 — Présent',
      periodEn: 'Aug 2025 — Present',
      title: 'Web Developer — Alias Agency',
      titleEn: 'Web Developer — Alias Agency',
      desc: "Conception et développement de sites et applications web modernes, interfaces sur mesure et expériences digitales pour les clients d'Alias Agency.",
      descEn: 'Designing and building modern websites, web applications, and custom digital experiences at Alias Agency.',
    },
    {
      period: 'Sept 2025 — Juin 2026',
      periodEn: 'Sept 2025 — June 2026',
      title: 'Stagiaire Data Science & Intelligence Artificielle — Alias Agency',
      titleEn: 'Data Science & Artificial Intelligence Intern — Alias Agency',
      desc: "Stage de spécialisation en science des données et intelligence artificielle : modélisation, analyse de données et intégration de briques IA au sein d'Alias Agency.",
      descEn: 'Data Science and Artificial Intelligence internship focusing on data modeling, analytics, and AI feature integration at Alias Agency.',
    },
    {
      period: 'Nov 2024 — Août 2026',
      periodEn: 'Nov 2024 — Aug 2026',
      title: 'Frontend Developer — Yalidine El Djazair',
      titleEn: 'Frontend Developer — Yalidine El Djazair',
      desc: 'Développement d’interfaces web modernes, composants réactifs et expériences utilisateurs performantes chez Yalidine El Djazair.',
      descEn: 'Building modern frontend architectures, reactive interfaces, and high-performance user experiences at Yalidine El Djazair.',
    },
    {
      period: 'Juin 2024 — Sept 2024',
      periodEn: 'June 2024 — Sept 2024',
      title: 'Stagiaire Développeur — Yalidine El Djazair',
      titleEn: 'Developer Intern — Yalidine El Djazair',
      desc: 'Stage de développement logiciel et web au sein des équipes techniques de Yalidine El Djazair.',
      descEn: 'Software and web development internship with the engineering team at Yalidine El Djazair.',
    },
  ],
};

export const SKILLS_GROUPS = [
  {
    group: 'Frontend & Motion',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Three.js', 'GSAP', 'Angular', 'Flutter', 'Dart', 'Technical SEO'],
  },
  {
    group: 'Backend & Real-Time',
    items: ['Laravel 13', 'PHP 8.3', 'Node.js', 'Express', 'WebSocket (ws)', 'Spring Boot', 'GraphQL', 'Firebase', 'Odoo'],
  },
  {
    group: 'Languages & Desktop',
    items: ['JavaScript', 'Python', 'Java', 'C', 'Kotlin', 'Electron', 'PowerShell COM'],
  },
  {
    group: 'Data, Maps & DevOps',
    items: ['MySQL', 'PostgreSQL', 'SQLite', 'Elasticsearch', 'Docker', 'GitHub Actions', 'Leaflet', 'Google Maps API', 'Postman'],
  },
];

export const PROJECTS: PortfolioProject[] = [
  {
    slug: 'ciem-2026',
    index: '01',
    title: 'CIEM 2026',
    shortTitle: 'CIEM 2026',
    subtitle: 'Plateforme Officielle Événementielle, Badges PDF & App Desktop Hors-Ligne',
    subtitleEn: 'International Maritime Conference Platform, PDF Badges & Offline Check-in Desktop',
    location: 'Alger · Hyatt Regency',
    year: '2026',
    status: 'Production',
    category: 'platforms',
    categoryLabel: 'Plateforme Événementielle',
    categoryLabelEn: 'Event Platform & Desktop',
    accentColor: '#38BDF8',
    accentSoft: '#93C5FD',
    role: 'Full-Stack, Desktop & CI/CD',
    roleEn: 'Full-Stack, Desktop & CI/CD Lead',
    client: 'Global Trade Services × WTC Algiers',
    stack: ['Next.js 14', 'TypeScript', 'Laravel 13', 'MySQL', 'Electron 45', 'FPDF', 'pdf-lib', 'Chart.js', 'GSAP', 'GitHub Actions'],
    liveUrl: 'https://ciem2026.gts-algeria.com/',
    githubUrl: 'https://github.com/ISSAM2411/CIEM',
    heroImages: [
      '/screenshots/ciem/thumbnail.webp',
      '/screenshots/ciem/01-hero.webp',
      '/screenshots/ciem/04-speakers.webp',
    ],
    summary:
      "Plateforme complète de la 4ᵉ Conférence Internationale sur l'Économie Maritime (CIEM 2026). Elle couvre le site vitrine trilingue (FR/EN/AR RTL), 4 portails d'accréditation, un moteur de génération de bulletins & badges PDF, un back-office complet avec CMS/RBAC, ainsi qu'une application Electron dédiée à l'émargement Jour-J sans connexion.",
    summaryEn:
      'Complete digital ecosystem for the 4th International Maritime Economy Conference (CIEM 2026). Combines a trilingual (FR/EN/AR RTL) showcase, 4 accreditation portals, client & server PDF badge/bulletin generation, a full RBAC admin & CMS suite, and an offline Electron check-in & thermal badge printing app.',
    challenge:
      "Orchestrer en toute fiabilité les inscriptions d'entreprises multi-délégués, la génération de bulletins A4 signés, le contrôle d'accès par QR code le jour J (même en cas de coupure réseau) et la gestion éditoriale sur un hébergement cPanel mutualisé.",
    challengeEn:
      'Seamlessly handle multi-delegate corporate registrations, signed A4 registration bulletins, Day-J QR badge check-in (even offline), and live CMS updates on shared cPanel hosting.',
    solution:
      "Architecture hybride Next.js Static Export + API Laravel 13 Sanctum déployée par pipeline FTP GitHub Actions, couplée à un designer visuel de badges B4/A4, 6 mailables transactionnels, un tracker analytics web intégré et une app Electron 45 avec file de synchronisation bidirectionnelle.",
    solutionEn:
      'Built a Next.js static export paired with a Laravel 13 Sanctum API deployed via automated FTP CI/CD, featuring an interactive B4/A4 badge designer, 6 transactional mailers, built-in web traffic analytics, and an Electron 45 offline-first desktop companion with silent printing.',
    metrics: [
      { value: 'FR / EN / AR', label: 'Trilingue + RTL automatique', labelEn: 'Trilingual + Auto RTL' },
      { value: '5 Rôles', label: 'Contrôle d’accès RBAC', labelEn: 'RBAC Permission Tree' },
      { value: 'Electron 45', label: 'Check-in hors-ligne & impression', labelEn: 'Offline Check-in & Print' },
      { value: '35.1%', label: 'Taux de conversion web mesuré', labelEn: 'Tracked Conversion Rate' },
    ],
    featuredInBento: true,
    bentoSpan: 'full',
    gallerySections: [
      {
        label: 'VITRINE ÉVÉNEMENTIELLE TRILINGUE',
        labelEn: 'TRILINGUAL LANDING & SHOWCASE',
        layout: 'grid',
        images: [
          { src: '/screenshots/ciem/01-hero.webp', caption: 'Hero — 4ᵉ Édition CIEM 2026', captionEn: 'Hero — 4th Edition CIEM 2026' },
          { src: '/screenshots/ciem/02-about.webp', caption: 'À propos & Co-organisateurs GTS × WTCA', captionEn: 'About & Co-organizers GTS × WTCA' },
          { src: '/screenshots/ciem/03-themes.webp', caption: '4 Axes Thématiques Maritimes', captionEn: '4 Maritime Strategic Pillars' },
          { src: '/screenshots/ciem/04-speakers.webp', caption: 'Grille des Intervenants & Experts', captionEn: 'Speakers & Experts Showcase' },
          { src: '/screenshots/ciem/05-programme.webp', caption: 'Timeline du Programme Officiel', captionEn: 'Official Schedule Timeline' },
          { src: '/screenshots/ciem/06-sponsors-partners.webp', caption: 'Sponsors & Partenaires Institutionnels', captionEn: 'Sponsors & Institutional Partners' },
        ],
      },
      {
        label: 'PORTAILS D’INSCRIPTION, EXPOSANTS & FEEDBACK',
        labelEn: 'REGISTRATION, EXHIBITORS & FEEDBACK PORTALS',
        layout: 'grid',
        images: [
          { src: '/screenshots/ciem/07-inscription.webp', caption: 'Inscription Entreprise Multi-Délégués + PDF A4', captionEn: 'Multi-Delegate Registration + A4 PDF' },
          { src: '/screenshots/ciem/08-exposer.webp', caption: 'Portail Réservation de Stands Exposants', captionEn: 'Exhibitor Stand Reservation Portal' },
          { src: '/screenshots/ciem/09-vip.webp', caption: 'Accréditation VIP, Officiels & Presse', captionEn: 'VIP, Officials & Press Accreditation' },
          { src: '/screenshots/ciem/11-upload-bulletin.webp', caption: 'Dépôt Sécurisé du Bulletin Signé', captionEn: 'Token-Secured Signed Bulletin Upload' },
          { src: '/screenshots/ciem/10-feedback.webp', caption: 'Questionnaire Satisfaction Post-Événement', captionEn: 'Post-Event Satisfaction Survey' },
        ],
      },
    ],
  },
  {
    slug: 'benji-ecommerce',
    index: '02',
    title: 'BENJI',
    shortTitle: 'BENJI',
    subtitle: 'Marketplace E-Commerce Multi-Clubs, Configurateur de Maillots & Sponsoring',
    subtitleEn: 'Multi-Club Sports E-Commerce, Interactive Jersey Customizer & Sponsoring',
    location: 'France · Multi-Clubs',
    year: '2026',
    status: 'Completed',
    category: 'ecommerce',
    categoryLabel: 'E-Commerce & Configurateur',
    categoryLabelEn: 'E-Commerce & Configurator',
    accentColor: '#10B981',
    accentSoft: '#6EE7B7',
    role: 'Full-Stack & UI/UX Engineer',
    roleEn: 'Full-Stack & UI/UX Engineer',
    client: 'BENJI — Équipements Officiels & Clubs Amateurs',
    stack: ['React 19', 'TypeScript', 'Vite 8', 'Tailwind CSS 4', 'Three.js', 'Laravel 13', 'Sanctum', 'MySQL'],
    liveUrl: 'https://clubkit.gts-algeria.com/',
    githubUrl: 'https://github.com/ISSAM2411/clubkit-ecommerce-sport',
    heroImages: [
      '/screenshots/benji/thumbnail.webp',
      '/screenshots/benji/01-home-hero.webp',
      '/screenshots/benji/05-create-club-hero.webp',
    ],
    summary:
      "Marketplace full-stack dédiée aux clubs sportifs amateurs : chaque club ouvre sa boutique officielle en 5 minutes à ses couleurs, les familles équipent leurs joueurs avec transparence totale sur la somme reversée au club, et les sponsors locaux financent directement les équipes.",
    summaryEn:
      'Full-stack marketplace empowering amateur sports clubs to launch branded storefronts in 5 minutes, sell customized kits with transparent club fundraising, equip whole families in one click, and connect with local corporate sponsors.',
    challenge:
      'Offrir une création de boutique et une personnalisation de maillots fluide en temps réel tout en calculant avec exactitude la répartition financière entre coût de production, commission plateforme, suppléments flocage et reversement club/sponsor.',
    challengeEn:
      'Deliver realistic real-time kit customization and instant club storefront onboarding alongside transparent multi-party financial splits across production cost, platform commission, flocage fees, and club/sponsor payouts.',
    solution:
      "Développement d'un configurateur interactif de maillots (modèles, couleurs col/manches, face/dos, logo club), d'un calculateur backend unifié (`ContributionCalculator`), et d'espaces complets pour les familles, clubs, sponsors et administration.",
    solutionEn:
      'Engineered an interactive jersey customizer (cut, body & collar/sleeve colors, front/back, club crest), a unified backend `ContributionCalculator`, and dedicated workspaces for families, clubs, sponsors, and platform admins.',
    metrics: [
      { value: '5 min', label: 'Ouverture boutique club clé en main', labelEn: 'Turnkey Club Storefront Setup' },
      { value: '4 Espaces', label: 'Acheteur · Club · Sponsor · Admin', labelEn: 'Buyer · Club · Sponsor · Admin' },
      { value: '100%', label: 'Transparence contribution club', labelEn: 'Transparent Club Payouts' },
      { value: 'PHPUnit', label: 'Tests API & CI/CD cPanel', labelEn: 'Automated Tests & CI/CD' },
    ],
    featuredInBento: true,
    bentoSpan: 'half',
    gallerySections: [
      {
        label: 'MARKETPLACE, CATÉGORIES & PARCOURS FAMILLES',
        labelEn: 'MARKETPLACE, CATEGORIES & FAMILY STOREFRONTS',
        layout: 'grid',
        images: [
          { src: '/screenshots/benji/01-home-hero.webp', caption: 'Accueil BENJI & Compteur Contributions Clubs', captionEn: 'BENJI Hero & Club Contributions Ticker' },
          { src: '/screenshots/benji/02-top-categories.webp', caption: 'Top Catégories — Kits Complets, Maillots, Survêtements & Junior', captionEn: 'Top Categories — Full Kits, Jerseys, Tracksuits & Junior' },
          { src: '/screenshots/benji/03-clubs-family.webp', caption: 'Clubs Partenaires & Bannière « Équipez Toute la Famille »', captionEn: 'Featured Partner Clubs & Family Pack Banner' },
          { src: '/screenshots/benji/04-sponsor-how-it-works.webp', caption: 'Devenez Sponsor Local & Fonctionnement en 3 Étapes', captionEn: 'Local Sponsoring CTA & 3-Step Flow' },
        ],
      },
      {
        label: 'CRÉATION DE BOUTIQUE, DESIGNER MAILLOT & DASHBOARD CLUB',
        labelEn: 'CLUB CREATION, JERSEY DESIGNER & FINANCIAL DASHBOARD',
        layout: 'grid',
        images: [
          { src: '/screenshots/benji/05-create-club-hero.webp', caption: 'Ouverture Boutique Officielle en 5 Minutes & Aperçu Maillot', captionEn: '5-Minute Club Storefront Launch & Jersey Preview' },
          { src: '/screenshots/benji/06-create-club-designer.webp', caption: 'Formulaire Création Club & Configurateur Design de Maillot', captionEn: 'Club Registration & Interactive Jersey Designer' },
          { src: '/screenshots/benji/07-club-dashboard-finances.webp', caption: 'Espace Club — Finances, Commandes & Visites Boutique par Jour', captionEn: 'Club Space — Financial KPIs & Daily Storefront Traffic' },
        ],
      },
    ],
  },
  {
    slug: 'vesseltrack-live',
    index: '03',
    title: 'VESSELTRACK LIVE',
    shortTitle: 'VESSELTRACK',
    subtitle: 'Radar Maritime AIS Temps Réel (25k+ Navires) & Console d’Audit IUU GFW v3',
    subtitleEn: 'Real-Time AIS Maritime Radar (25k+ Vessels) & GFW v3 IUU Risk Audit Console',
    location: 'Global · WebSocket AIS',
    year: '2026',
    status: 'Completed',
    category: 'realtime',
    categoryLabel: 'Temps Réel & Maritime',
    categoryLabelEn: 'Real-Time & Maritime Data',
    accentColor: '#06B6D4',
    accentSoft: '#67E8F9',
    role: 'System & Real-Time Architect',
    roleEn: 'Real-Time & Data Systems Engineer',
    client: 'Maritime Intelligence / GTS',
    stack: ['Node.js', 'Express 5', 'WebSocket (ws)', 'Leaflet', 'HTML5 Canvas', 'AISStream.io', 'GFW API v3', 'Open-Meteo Marine', 'OpenSeaMap'],
    confidential: true,
    heroImages: [
      '/screenshots/tracking/01-radar-cockpit.webp',
      '/screenshots/tracking/02-vessel-detail-weather.webp',
      '/screenshots/tracking/04-gfw-iuu-insights-top.webp',
    ],
    summary:
      "Cockpit de surveillance maritime VTS en temps réel agréguant 6 flux AIS mondiaux (AISStream, OpenSeaFeed, Pelyr, Digitraffic, VesselFinder, APRS.fi) et la constellation S-AIS, couplé à la météo marine Open-Meteo et à une console d'audit pêche illicite (IUU) sur l'API Global Fishing Watch v3.",
    summaryEn:
      'Real-time maritime VTS radar cockpit aggregating 6 global AIS networks, S-AIS satellite orbital footprints, Open-Meteo marine weather, 350+ UN/LOCODE ports, and an IUU fishing risk & due-diligence console powered by Global Fishing Watch API v3.',
    challenge:
      'Ingérer et diffuser à haute fréquence des milliers de messages AIS hétérogènes sans saturer le navigateur, tout en rendant plus de 25 000 marqueurs vectoriels orientés à 60 FPS.',
    challengeEn:
      'Ingest and stream high-frequency heterogeneous AIS feeds without choking browser rendering, while plotting 25,000+ heading-oriented vessel vectors at 60 FPS.',
    solution:
      'Moteur de diffusion WebSocket par deltas toutes les 400 ms côté serveur (`VesselStore` en mémoire avec déduplication et élagage 24h) combiné à un renderer Canvas HTML5 sur Leaflet, un parser de voyages UN/LOCODE et un calculateur de score de risque IUU (/100).',
    solutionEn:
      'Implemented a 400ms delta-streaming WebSocket gateway backed by an in-memory `VesselStore`, a custom HTML5 Canvas layer over Leaflet, a UN/LOCODE voyage distance calculator, and a 5-indicator IUU due-diligence scoring engine.',
    metrics: [
      { value: '25,000+', label: 'Navires rendus à 60 FPS', labelEn: 'Vessels Rendered at 60 FPS' },
      { value: '6 Flux AIS', label: 'AISStream · OSF · GFW · Digitraffic', labelEn: 'Multi-Network AIS Ingestion' },
      { value: '350+ Ports', label: 'Calcul orthodromique UN/LOCODE', labelEn: 'UN/LOCODE Route & ETA Math' },
      { value: '400 ms', label: 'Streaming WebSocket par deltas', labelEn: 'Delta WebSocket Broadcasts' },
    ],
    featuredInBento: true,
    bentoSpan: 'half',
    gallerySections: [
      {
        label: 'COCKPIT RADAR VTS & TÉLÉMÉTRIE NAVIRE',
        labelEn: 'VTS RADAR COCKPIT & VESSEL TELEMETRY',
        layout: 'single',
        images: [
          { src: '/screenshots/tracking/01-radar-cockpit.webp', caption: 'Cockpit Radar VTS — Détroit de Gibraltar & Flux AIS Live', captionEn: 'VTS Radar Cockpit — Strait of Gibraltar Live AIS' },
          { src: '/screenshots/tracking/02-vessel-detail-weather.webp', caption: 'Fiche Technique CORONA SEA, Météo Marine Open-Meteo & Sillage', captionEn: 'CORONA SEA Technical Sheet, Marine Weather & Trail' },
        ],
      },
      {
        label: 'REGISTRE MONDIAL GFW v3 & AUDIT RISQUE IUU',
        labelEn: 'GFW v3 VESSEL REGISTRY & IUU AUDIT CONSOLE',
        layout: 'grid',
        images: [
          { src: '/screenshots/tracking/03-gfw-vessel-registry.webp', caption: 'Recherche Multi-Registres GFW v3 (« MAERSK »)', captionEn: 'GFW v3 Multi-Registry Search' },
          { src: '/screenshots/tracking/04-gfw-iuu-insights-top.webp', caption: 'Calcul d’Indice de Risque IUU & Couverture AIS', captionEn: 'IUU Risk Index & AIS Blackout KPIs' },
          { src: '/screenshots/tracking/05-gfw-iuu-audit-table.webp', caption: 'Rapport Détaillé Due Diligence & Export Audit', captionEn: 'Detailed Due Diligence Audit Table' },
        ],
      },
    ],
  },
  {
    slug: 'abm-barcelona-2026',
    index: '04',
    title: 'ABM BARCELONA 2026',
    shortTitle: 'ABM 2026',
    subtitle: 'Mission B2B Algérie–Espagne, Bulletin PDF Automatisé & Live Q&A Panels',
    subtitleEn: 'Algeria–Spain B2B Mission, Automated PDF Bulletins & Real-Time Panel Q&A',
    location: 'Barcelone · Espagne',
    year: '2026',
    status: 'Production',
    category: 'platforms',
    categoryLabel: 'Plateforme Mission B2B',
    categoryLabelEn: 'B2B Trade Mission Platform',
    accentColor: '#E11D48',
    accentSoft: '#FDA4AF',
    role: 'Full-Stack & DevOps',
    roleEn: 'Full-Stack & DevOps Lead',
    client: 'GTS × CLS Strategy × Cambra de Barcelona × WTCA',
    stack: ['Next.js 14', 'TypeScript', 'Laravel 13', 'MySQL', 'pdf-lib', 'Recharts', 'Motion', 'GSAP', 'Python FTP'],
    liveUrl: 'https://abm2026.gts-algeria.com/',
    githubUrl: 'https://github.com/ISSAM2411/ABM2026',
    heroImages: [
      '/screenshots/abm/thumbnail.webp',
      '/screenshots/abm/01-hero.webp',
      '/screenshots/abm/08-questions.webp',
    ],
    summary:
      "Plateforme officielle de la mission d'affaires bilatérale Algeria Business Meetings à Barcelone (26 Nov 2026). Intègre un portail trilingue (FR/EN/ES), l'inscription B2B avec génération PDF A4 (40 000 DA HT), l'isolation de tables `abm_` en base partagée et un système complet de Q&A en direct pour 5 panels thématiques.",
    summaryEn:
      'Official digital platform for the Algeria–Spain bilateral trade mission in Barcelona. Features trilingual FR/EN/ES support, multi-step corporate registration with `pdf-lib` 2-page PDF bulletins, isolated `abm_*` MySQL tables, and a live QR-driven Q&A & moderator console across 5 conference panels.',
    challenge:
      'Déployer une seconde plateforme événementielle majeure sur la même base MySQL cPanel que CIEM sans collision de données, tout en offrant aux animateurs de conférence une console de modération en temps réel pour les questions du public.',
    challengeEn:
      'Deploy a separate international event platform sharing the same cPanel MySQL instance as CIEM with zero collisions, plus a real-time audience Q&A workflow for live panel moderators.',
    solution:
      'Préfixage natif Laravel (`DB_PREFIX=abm_`), script Python de synchronisation FTP ordonnée (`assets` avant `HTML`), génération de QR codes salles vers `/questions`, et interface `/moderateur` temps réel pour projeter et filtrer les questions.',
    solutionEn:
      'Configured transparent Laravel `DB_PREFIX=abm_` isolation, built an ordered Python FTP sync script (`ftp_upload_frontend.py`), generated room QR posters routing to `/questions`, and built `/moderateur` for live question curation.',
    metrics: [
      { value: 'FR / EN / ES', label: 'Interface B2B trilingue', labelEn: 'Trilingual B2B Portal' },
      { value: '5 Panels', label: 'Système Q&A & Modérateur Live', labelEn: 'Live Q&A & Moderator Console' },
      { value: 'abm_*', label: 'Isolation totale base partagée', labelEn: 'Isolated Shared MySQL Schema' },
      { value: 'Turnstile', label: 'Sécurité anti-bot & backups auto', labelEn: 'Turnstile Security & Auto Backups' },
    ],
    featuredInBento: true,
    bentoSpan: 'full',
    gallerySections: [
      {
        label: 'VITRINE BILATÉRALE & PARCOURS D’INSCRIPTION',
        labelEn: 'BILATERAL SHOWCASE & REGISTRATION FLOW',
        layout: 'grid',
        images: [
          { src: '/screenshots/abm/01-hero.webp', caption: 'Hero Bilatéral Algérie–Espagne', captionEn: 'Bilateral Hero — Barcelona 2026' },
          { src: '/screenshots/abm/02-mission-pillars.webp', caption: 'Présentation de la Mission & 4 Piliers', captionEn: 'Mission Overview & 4 B2B Pillars' },
          { src: '/screenshots/abm/03-opportunities.webp', caption: 'Avantages & Matchmaking B2B', captionEn: 'Matchmaking Benefits' },
          { src: '/screenshots/abm/04-speakers.webp', caption: 'Intervenants d’Honneur', captionEn: 'Keynote Speakers' },
          { src: '/screenshots/abm/05-programme-partners.webp', caption: 'Programme & Partenaires Officiels', captionEn: 'Schedule & Institutional Partners' },
          { src: '/screenshots/abm/06-inscription.webp', caption: 'Portail Inscription Entreprises', captionEn: 'Registration Portal' },
          { src: '/screenshots/abm/07-upload-bulletin.webp', caption: 'Dépôt du Bulletin Signé', captionEn: 'Signed Bulletin Upload' },
        ],
      },
      {
        label: 'INTERACTION SALLE EN DIRECT (Q&A PANELS)',
        labelEn: 'LIVE PANEL Q&A',
        layout: 'grid',
        images: [
          { src: '/screenshots/abm/08-questions.webp', caption: 'Portail Public /questions — Envoi de questions par QR', captionEn: 'Public Q&A Portal (/questions)' },
          { src: '/screenshots/abm/09-moderateur.webp', caption: 'Console Modérateur Temps Réel (/moderateur)', captionEn: 'Real-Time Moderator Console (/moderateur)' },
        ],
      },
    ],
  },
  {
    slug: 'gts-mailing-desktop',
    index: '05',
    title: 'GTS MAILING',
    shortTitle: 'GTS MAILING',
    subtitle: 'Suite Desktop Electron d’Emailing B2B via Outlook COM & Tracking Commercial',
    subtitleEn: 'Electron Desktop Outlook COM Mass-Mailing Suite & Hot-Lead Analytics',
    location: 'Windows x64 · Electron',
    year: '2026',
    status: 'Production',
    category: 'desktop',
    categoryLabel: 'Application Desktop',
    categoryLabelEn: 'Desktop Application',
    accentColor: '#14B8A6',
    accentSoft: '#5EEAD4',
    role: 'Desktop Architect & Developer',
    roleEn: 'Desktop Architect & Lead Engineer',
    client: 'GTS Algeria (Équipes Commerciales)',
    stack: ['Electron 35', 'Node.js', 'PowerShell COM', 'Outlook / Word COM', 'ExcelJS', 'PHP / SQLite Track Server', 'NSIS Installer'],
    confidential: true,
    heroImages: [
      '/screenshots/gts-mailing/01-accueil-campagnes.webp',
      '/screenshots/gts-mailing/02-editeur-campagne.webp',
      '/screenshots/gts-mailing/04-suivi-journaux.webp',
    ],
    summary:
      "Application desktop Windows 100 % autonome (installateur NSIS) pilotant Microsoft Outlook Classic et Word via un pont PowerShell COM pour orchestrer des campagnes emailing B2B multi-comptes avec rotation Round-Robin, audit anti-spam, vérification MX et suivi commercial des « Prospects Chauds ».",
    summaryEn:
      'Self-contained Windows desktop application (NSIS installer) automating Microsoft Outlook Classic and Word via a persistent PowerShell COM bridge. Delivers multi-account Round-Robin sending, time-slot batching, crash/reboot auto-recovery, spam scoring, email MX verification, and hot-lead analytics.',
    challenge:
      "Permettre aux équipes non techniques d'envoyer des campagnes personnalisées via leurs vrais comptes Outlook professionnels sans dépendre de Python/Node, tout en évitant le blocage anti-spam et en récupérant automatiquement une campagne interrompue après redémarrage du PC.",
    challengeEn:
      'Empower non-technical teams to send personalized campaigns from corporate Outlook accounts without external runtimes, prevent spam throttling via smart batch scheduling, and auto-resume interrupted sends across PC reboots.',
    solution:
      "Architecture Electron sécurisée (`contextIsolation`) communiquant en JSON Base64 avec un worker PowerShell COM (`Outlook.Application` / `Word.Application`), couplée à un moteur de reprise sur disque + Registre Windows et un serveur PHP léger de tracking ouvertures/clics sur cPanel.",
    solutionEn:
      'Built an isolated Electron architecture talking over Base64 JSON stdin/stdout to a PowerShell COM worker, paired with persistent crash-recovery state + Windows Registry auto-start and a lightweight PHP/SQLite cPanel pixel & click tracking server.',
    metrics: [
      { value: '12 Modules', label: 'Architecture Node / Electron', labelEn: 'Modular Node / Electron Core' },
      { value: 'COM Bridge', label: 'Pilotage natif Outlook & Word', labelEn: 'Native Outlook & Word Automation' },
      { value: '90 / 100', label: 'Auditeur Anti-Spam & MX intégré', labelEn: 'Built-in Spam & MX Auditor' },
      { value: 'Auto-Resume', label: 'Reprise automatique après reboot', labelEn: 'Reboot Auto-Recovery Engine' },
    ],
    featuredInBento: true,
    bentoSpan: 'half',
    gallerySections: [
      {
        label: 'ORCHESTRATION, ÉDITION & BASE DE CONTACTS',
        labelEn: 'CAMPAIGN ORCHESTRATION, EDITOR & CONTACTS DB',
        layout: 'grid',
        images: [
          { src: '/screenshots/gts-mailing/01-accueil-campagnes.webp', caption: 'Accueil — Création, Ouverture & Duplication de Campagnes', captionEn: 'Launcher — Create, Open & Duplicate Campaigns' },
          { src: '/screenshots/gts-mailing/02-editeur-campagne.webp', caption: 'Éditeur Multi-Comptes Outlook & Design HTML en direct', captionEn: 'Multi-Account Editor & Live HTML Builder' },
          { src: '/screenshots/gts-mailing/03-base-contacts.webp', caption: 'Base de Contacts Segmentée par Tags & Synchro cPanel', captionEn: 'Segmented Contacts DB & cPanel Sync' },
        ],
      },
      {
        label: 'MONITORING, DÉLIVRABILITÉ & ANALYTICS HOT LEADS',
        labelEn: 'LIVE MONITORING, DELIVERABILITY & HOT LEADS',
        layout: 'grid',
        images: [
          { src: '/screenshots/gts-mailing/04-suivi-journaux.webp', caption: 'Suivi Temps Réel par Tranches Horaires & Journaux', captionEn: 'Batch Scheduler & Real-Time Logs' },
          { src: '/screenshots/gts-mailing/05-statistiques-clics.webp', caption: 'Statistiques Ouvertures/Clics & Prospects Chauds', captionEn: 'Open/Click Analytics & Hot Leads' },
          { src: '/screenshots/gts-mailing/06-score-antispam.webp', caption: 'Audit & Score Anti-Spam du Contenu (90/100)', captionEn: 'Content Anti-Spam Analyzer (90/100)' },
          { src: '/screenshots/gts-mailing/08-parametres-envoi-dark.webp', caption: 'Paramètres d’Envoi, Quotas & Mode Sombre', captionEn: 'Sending Quotas & Dark Theme' },
        ],
      },
    ],
  },
  {
    slug: 'adf-2026',
    index: '06',
    title: 'ALGIERS DESIGN FORUM',
    shortTitle: 'ADF 2026',
    subtitle: 'Portail Forum Design, Back-Office cPanel, Pipeline Data Python & Secours Hors-Ligne',
    subtitleEn: 'Algiers Design Forum Portal, cPanel Admin, Python Data Pipeline & Offline Tool',
    location: 'Alger · Palais de la Culture',
    year: '2026',
    status: 'Production',
    category: 'platforms',
    categoryLabel: 'Événementiel & Data Pipeline',
    categoryLabelEn: 'Event Platform & Data Pipeline',
    accentColor: '#F59E0B',
    accentSoft: '#FCD34D',
    role: 'Web, Admin, Data & Ops Tools',
    roleEn: 'Web, Admin & Data Operations Engineer',
    client: 'Algiers Design Forum / GTS',
    stack: ['HTML5 / CSS3 / JS', 'Tailwind CSS', 'PHP / MySQL', 'Chart.js', 'Python (pandas)', 'qrcodejs', 'cPanel'],
    liveUrl: 'https://forumdesign.gts-algeria.com/index.html',
    heroImages: [
      '/screenshots/adf/thumbnail.webp',
      '/screenshots/adf/01-hero.webp',
      '/screenshots/adf/03-speakers.webp',
    ],
    summary:
      "Écosystème digital de la 1ʳᵉ édition de l'Algiers Design Forum (05 Octobre 2026 au Palais de la Culture Moufdi-Zakaria) : site éditorial déployé sur cPanel, back-office PHP/MySQL complet (528 participants uniques, 64 VIPs, 150 scans Jour-J), outil de secours 100 % hors-ligne (`secours.html`) et pipeline Python de nettoyage CSV.",
    summaryEn:
      'Digital ecosystem for the inaugural Algiers Design Forum (Palais de la Culture, Algiers): editorial production website, PHP/MySQL cPanel admin & QR scanner (528 unique participants, 64 VIPs, 150 check-ins), 100% offline emergency check-in HTML tool (`secours.html`), and Python data deduplication pipeline.',
    challenge:
      "Garantir un accueil fluide de plus de 500 architectes, designers, universitaires et VIPs avec statistiques sectorielles précises et continuité de service totale même sans Wi-Fi sur le lieu de l'événement.",
    challengeEn:
      'Ensure smooth on-site check-in for 500+ architects, designers, academics, and VIPs with accurate sector analytics and zero downtime even if venue Wi-Fi drops.',
    solution:
      'Développement du back-office `/admin` (dashboard analytique, gestion participants/exposants/avis, scanner QR), complété par `secours.html` (émargement + impression badges QR 100 % client-side) et `run_pipeline.py` (déduplication & classification sectorielle `pandas`).',
    solutionEn:
      'Delivered the `/admin` PHP/MySQL suite (analytics dashboard, QR scanner, feedback tracker) alongside `secours.html` (offline CSV/QR badge printer) and `run_pipeline.py` (`pandas` deduplication & macro-sector normalization).',
    metrics: [
      { value: '528', label: 'Participants uniques dédupliqués', labelEn: 'Unique Deduplicated Attendees' },
      { value: '300+', label: 'Entreprises & Universités', labelEn: 'Companies & Universities' },
      { value: '65%', label: 'Architectes & Designers', labelEn: 'Architects & Designers' },
      { value: '100% Offline', label: 'Mode secours HTML/QR autonome', labelEn: 'Offline HTML/QR Failover' },
    ],
    featuredInBento: true,
    bentoSpan: 'half',
    gallerySections: [
      {
        label: 'SITE PUBLIC ÉDITORIAL (FORUMDESIGN.GTS-ALGERIA.COM)',
        labelEn: 'PUBLIC EDITORIAL WEBSITE',
        layout: 'grid',
        images: [
          { src: '/screenshots/adf/01-hero.webp', caption: 'Hero — Palais de la Culture Moufdi-Zakaria', captionEn: 'Editorial Hero — Algiers' },
          { src: '/screenshots/adf/02-about.webp', caption: 'Section « Penser le design autrement »', captionEn: 'About — Rethinking Design' },
          { src: '/screenshots/adf/03-speakers.webp', caption: 'Carrousel Intervenants (Aric Chen, Zaha Hadid Foundation…)', captionEn: 'Speakers Carousel (Aric Chen & Guests)' },
          { src: '/screenshots/adf/04-programme.webp', caption: 'Programme de la Journée', captionEn: 'Full-Day Forum Schedule' },
          { src: '/screenshots/adf/05-partners.webp', caption: 'Sponsors & Partenaires Médias', captionEn: 'Sponsors & Media Partners' },
          { src: '/screenshots/adf/06-inscription.webp', caption: 'Portail Inscription', captionEn: 'Registration Portal' },
          { src: '/screenshots/adf/07-feedback.webp', caption: 'Formulaire de Satisfaction', captionEn: 'Participant Feedback Form' },
        ],
      },
    ],
  },
  {
    slug: 'sonatrach-ep',
    index: '07',
    title: 'SONATRACH EP',
    shortTitle: 'SONATRACH EP',
    subtitle: 'Plateforme de Gestion d’Entreprise & Tableaux de Bord Décisionnels',
    subtitleEn: 'Enterprise Management Platform & Executive Analytics Dashboard',
    location: 'Alger · Entreprise',
    year: '2024',
    status: 'Completed',
    category: 'academic',
    categoryLabel: 'Plateforme Entreprise',
    categoryLabelEn: 'Enterprise Platform',
    accentColor: '#F97316',
    accentSoft: '#FDBA74',
    role: 'Full-Stack Developer',
    roleEn: 'Full-Stack Developer',
    client: 'Sonatrach EP (Projet Académique / Entreprise)',
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Docker'],
    liveUrl: 'https://v0-projet-specialite.vercel.app/',
    heroImages: [
      '/screenshots/sonatrach/thumbnail.webp',
      '/screenshots/sonatrach/01-woms-cover.webp',
      '/screenshots/sonatrach/02-gestion-equipe.webp',
    ],
    summary:
      "Plateforme de gestion d'entreprise conçue pour le suivi opérationnel des équipes, des ressources et des indicateurs de performance au sein de Sonatrach EP.",
    summaryEn:
      'Enterprise management platform designed for operational team coordination, resource tracking, and advanced executive KPI dashboards for Sonatrach EP.',
    challenge:
      'Centraliser des flux de données multi-services dans une interface web claire, sécurisée et conteneurisée pour un déploiement reproductible.',
    challengeEn:
      'Centralize multi-department workflows into a responsive, containerized web platform with fast Redis-backed querying.',
    solution:
      'Frontend React + TypeScript adossé à une API Node.js, persistance PostgreSQL, mise en cache Redis et orchestration Docker.',
    solutionEn:
      'React + TypeScript frontend backed by a Node.js API, PostgreSQL persistence, Redis caching, and Dockerized deployment.',
    metrics: [
      { value: 'PostgreSQL', label: 'Base relationnelle robuste', labelEn: 'Relational Persistence' },
      { value: 'Redis', label: 'Cache haute performance', labelEn: 'High-Speed Caching' },
      { value: 'Docker', label: 'Conteneurisation complète', labelEn: 'Containerized Stack' },
    ],
    gallerySections: [
      {
        label: 'INTERFACES & PLATEFORME WOMS',
        labelEn: 'WOMS PLATFORM INTERFACES',
        layout: 'grid',
        images: [
          { src: '/screenshots/sonatrach/01-woms-cover.webp', caption: 'Plateforme Well Operations Monitoring System (WOMS)', captionEn: 'Well Operations Monitoring System (WOMS) Overview' },
          { src: '/screenshots/sonatrach/02-gestion-equipe.webp', caption: 'Module Gestion d’Équipe & Personnel E&P', captionEn: 'E&P Team & Personnel Management Module' },
        ],
      },
    ],
  },
  {
    slug: 'ken-editor',
    index: '08',
    title: 'KEN EDITOR',
    shortTitle: 'KEN EDITOR',
    subtitle: 'Éditeur de Code Desktop Moderne basé sur Electron & Monaco Editor',
    subtitleEn: 'Modern Cross-Platform Code Editor Powered by Electron & Monaco',
    location: 'Desktop · Open Source',
    year: '2024',
    status: 'In Progress',
    category: 'desktop',
    categoryLabel: 'Outil Développeur Desktop',
    categoryLabelEn: 'Desktop Developer Tool',
    accentColor: '#A855F7',
    accentSoft: '#D8B4FE',
    role: 'Creator & Core Developer',
    roleEn: 'Creator & Core Developer',
    client: 'Projet Personnel / Open Source',
    stack: ['Electron', 'TypeScript', 'Monaco Editor', 'Node.js'],
    liveUrl: 'https://play.google.com/store/apps/details?id=dev.moal.ken.android&hl=fr',
    githubUrl: 'https://github.com/ISSAM2411/ken-editor',
    heroImages: ['/legacy/projects/Ken_Editor_first.svg', '/legacy/projects/Ken_Editor_Phone_first.svg'],
    summary:
      'Éditeur de code desktop léger et moderne intégrant le moteur Monaco (VS Code), la coloration syntaxique multi-langages et une interface minimaliste orientée productivité.',
    summaryEn:
      'Modern lightweight desktop code editor powered by Electron, TypeScript, and the Monaco Editor engine for distraction-free development.',
    challenge:
      'Allier la richesse du moteur Monaco et des opérations fichiers Node.js dans une enveloppe Electron réactive.',
    challengeEn:
      'Bridge Monaco Editor intelligence with fast Node.js filesystem operations inside a sleek Electron shell.',
    solution:
      'Architecture Electron + TypeScript modulaire exposant la gestion d’arborescence et l’édition multi-onglets.',
    solutionEn:
      'Modular Electron + TypeScript architecture with multi-tab editing and native file-tree integration.',
    metrics: [
      { value: 'Monaco', label: 'Moteur d’édition VS Code', labelEn: 'VS Code Editing Engine' },
      { value: 'Electron', label: 'Exécution desktop native', labelEn: 'Native Desktop Runtime' },
    ],
    gallerySections: [
      {
        label: 'INTERFACE ÉDITEUR & APERÇUS',
        labelEn: 'EDITOR INTERFACE',
        layout: 'grid',
        images: [
          { src: '/legacy/projects/Ken_Editor_first.svg', caption: 'Vue principale Ken Editor', captionEn: 'Ken Editor Main Workspace' },
          { src: '/legacy/projects/Ken_Editor_Phone_first.svg', caption: 'Aperçu adaptatif & design', captionEn: 'Responsive UI Preview' },
        ],
      },
    ],
  },
  {
    slug: 'esi-doc',
    index: '09',
    title: 'ESI DOC',
    shortTitle: 'ESI DOC',
    subtitle: 'Système de Gestion & Recherche Documentaire pour l’ESI Alger',
    subtitleEn: 'Document Management & Search System for ESI Algiers',
    location: 'ESI Alger · Académique',
    year: '2024',
    status: 'In Progress',
    category: 'academic',
    categoryLabel: 'Gestion Documentaire',
    categoryLabelEn: 'Document Platform',
    accentColor: '#3B82F6',
    accentSoft: '#93C5FD',
    role: 'Full-Stack Developer',
    roleEn: 'Full-Stack Developer',
    client: 'École Nationale Supérieure d’Informatique (ESI)',
    stack: ['Vue.js', 'Laravel', 'MySQL', 'Elasticsearch'],
    liveUrl: 'https://new-esi-doc.vercel.app/login',
    heroImages: ['/legacy/projects/ESI_DOC_first.svg'],
    summary:
      "Plateforme de gestion documentaire et d'archivage intelligent conçue pour l'École Nationale Supérieure d'Informatique (ESI), dotée d'un moteur d'indexation plein texte Elasticsearch.",
    summaryEn:
      'Academic document management and indexing platform built for the Higher National School of Computer Science (ESI) with full-text Elasticsearch search.',
    challenge:
      'Permettre la recherche instantanée à travers des milliers de supports pédagogiques, mémoires et documents administratifs.',
    challengeEn:
      'Enable instant full-text search across thousands of academic documents, theses, and administrative archives.',
    solution:
      'Couplage Vue.js + API Laravel + MySQL synchronisé avec des index Elasticsearch dédiés.',
    solutionEn:
      'Vue.js SPA backed by Laravel & MySQL synchronized with dedicated Elasticsearch full-text indexes.',
    metrics: [
      { value: 'Elasticsearch', label: 'Recherche plein texte instantanée', labelEn: 'Full-Text Search Engine' },
      { value: 'Laravel + Vue', label: 'Architecture SPA découplée', labelEn: 'Decoupled SPA Architecture' },
    ],
    gallerySections: [
      {
        label: 'PORTAIL DOCUMENTAIRE',
        labelEn: 'DOCUMENT PORTAL',
        layout: 'single',
        images: [{ src: '/legacy/projects/ESI_DOC_first.svg', caption: 'Interface principale ESI Doc', captionEn: 'ESI Doc Main Interface' }],
      },
    ],
  },
  {
    slug: 'easy-quest',
    index: '10',
    title: 'EASY QUEST',
    shortTitle: 'EASY QUEST',
    subtitle: 'Plateforme Collaborative Q&A Étudiante en Temps Réel & Modération',
    subtitleEn: 'Real-Time Collaborative Student Q&A Platform & Advanced Moderation',
    location: 'ESI Alger · Web',
    year: '2023',
    status: 'Completed',
    category: 'academic',
    categoryLabel: 'Web Temps Réel',
    categoryLabelEn: 'Real-Time Web',
    accentColor: '#22C55E',
    accentSoft: '#86EFAC',
    role: 'Full-Stack Developer',
    roleEn: 'Full-Stack Developer',
    client: 'Communauté Étudiante',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'JWT'],
    githubUrl: 'https://github.com/issamboussebata/easy-quest',
    heroImages: ['/legacy/projects/EQ_home.svg', '/legacy/projects/EQ_Articles.svg', '/legacy/projects/EQ_moderators.svg'],
    summary:
      "Plateforme collaborative de questions-réponses pour étudiants avec mises à jour temps réel via Socket.io, publication d'articles techniques, authentification JWT et tableau de modération.",
    summaryEn:
      'Collaborative student Q&A platform featuring Socket.io real-time updates, technical articles publishing, JWT authentication, and a dedicated moderation console.',
    challenge:
      'Maintenir des échanges académiques de haute qualité en temps réel tout en outillant efficacement les modérateurs.',
    challengeEn:
      'Keep academic Q&A discussions responsive in real time while empowering moderators with clean review workflows.',
    solution:
      'Stack MERN (MongoDB, Express, React, Node.js) enrichi par Socket.io et des rôles sécurisés via JWT.',
    solutionEn:
      'MERN stack enhanced with Socket.io live events and JWT role-based moderation.',
    metrics: [
      { value: 'Socket.io', label: 'Notifications & flux temps réel', labelEn: 'Real-Time Live Feed' },
      { value: 'MERN + JWT', label: 'API REST sécurisée', labelEn: 'Secured REST Architecture' },
    ],
    gallerySections: [
      {
        label: 'ESPACES UTILISATEUR, ARTICLES & MODÉRATION',
        labelEn: 'Q&A, ARTICLES & MODERATION SCREENS',
        layout: 'grid',
        images: [
          { src: '/legacy/projects/EQ_home.svg', caption: 'Accueil & Fil de Questions', captionEn: 'Home & Q&A Feed' },
          { src: '/legacy/projects/EQ_Articles.svg', caption: 'Section Articles Collaboratifs', captionEn: 'Articles Section' },
          { src: '/legacy/projects/EQ_moderators.svg', caption: 'Interface de Modération Avancée', captionEn: 'Moderation Console' },
        ],
      },
    ],
  },
  // Temporarily hidden:
  // {
  //   slug: 'easy-way',
  //   index: '11',
  //   title: 'EASY WAY',
  //   shortTitle: 'EASY WAY',
  //   subtitle: 'Application Mobile de Navigation Urbaine & Évaluation de Trajets',
  //   subtitleEn: 'Mobile Urban Navigation & Route Evaluation App',
  //   location: 'Mobile · React Native',
  //   year: '2023',
  //   status: 'Completed',
  //   category: 'academic',
  //   categoryLabel: 'Application Mobile',
  //   categoryLabelEn: 'Mobile App',
  //   accentColor: '#EC4899',
  //   accentSoft: '#F9A8D4',
  //   role: 'Mobile Developer',
  //   roleEn: 'Mobile Developer',
  //   client: 'Projet Mobilité Urbaine',
  //   stack: ['React Native', 'Google Maps API', 'Firebase', 'Node.js'],
  //   heroImages: ['/legacy/events/Haick24.webp'],
  //   summary:
  //     "Application mobile de navigation intelligente permettant d'optimiser et d'évaluer les trajets urbains grâce à l'intégration de Google Maps API et la synchronisation Firebase.",
  //   summaryEn:
  //     'Cross-platform mobile application for urban route optimization and community trip evaluation built with React Native, Google Maps API, and Firebase.',
  //   challenge:
  //     "Croiser les données cartographiques Google Maps avec des retours d'expérience communautaires en mobilité urbaine.",
  //   challengeEn:
  //     'Combine Google Maps routing with real-time community trip ratings on mobile.',
  //   solution:
  //     'Application React Native connectée à Google Maps SDK, Firebase Auth/Firestore et services Node.js.',
  //   solutionEn:
  //     'React Native client integrated with Google Maps SDK, Firebase, and Node.js backend services.',
  //   metrics: [
  //     { value: 'React Native', label: 'Application iOS & Android', labelEn: 'Cross-Platform Mobile' },
  //     { value: 'Google Maps', label: 'Routage & géolocalisation', labelEn: 'Maps & Geolocation' },
  //   ],
  //   gallerySections: [
  //     {
  //       label: 'CONTEXTE & MOBILITÉ',
  //       labelEn: 'MOBILE NAVIGATION CONTEXT',
  //       layout: 'single',
  //       images: [{ src: '/legacy/events/Haick24.webp', caption: 'Écosystème mobile & hackathons mobilité', captionEn: 'Mobile & Hackathon Ecosystem' }],
  //     },
  //   ],
  // },
  {
    slug: 'cse-club-website',
    index: '11',
    title: 'CSE.CLUB',
    shortTitle: 'CSE.CLUB',
    subtitle: 'Site Officiel du Club Scientifique de l’ESI — Animations & Motion Design',
    subtitleEn: 'Official Scientific Club of ESI Website — Interactive UI Animations & Motion',
    location: 'ESI Alger · Web',
    year: '2025',
    status: 'Production',
    category: 'academic',
    categoryLabel: 'Site Web & Animations',
    categoryLabelEn: 'Website & Motion Design',
    accentColor: '#3B82F6',
    accentSoft: '#93C5FD',
    role: 'Contributeur Animations & Motion UI',
    roleEn: 'Frontend Animations & Motion Contributor',
    client: 'CSE — Club Scientifique de l’ESI',
    stack: ['React', 'Next.js', 'TypeScript', 'CSS Animations', 'Motion UI', 'Tailwind CSS'],
    liveUrl: 'https://cse.club/',
    heroImages: [
      '/screenshots/cse/01-hero.webp',
      '/screenshots/cse/04-members-team.webp',
      '/screenshots/cse/02-about.webp',
    ],
    summary:
      "Site vitrine officiel du Club Scientifique de l'ESI (cse.club), l'un des plus grands clubs tech étudiants d'Algérie fondé en 2008. Contribution à l'implémentation de plusieurs animations et transitions interactives à travers les sections clés du site.",
    summaryEn:
      'Official website for the Scientific Club of ESI (cse.club), one of Algeria’s largest student tech clubs founded in 2008. Contributed to building interactive UI animations and smooth transitions across key sections of the platform.',
    challenge:
      'Apporter du dynamisme et une identité visuelle fluide à un site riche en contenus (galerie membres, carrousels, mur de partenaires et transitions de sections) sans compromettre les performances.',
    challengeEn:
      'Deliver fluid visual dynamics across a media-rich site—including the member showcase, interactive sections, and partner wall—while keeping scrolling and rendering smooth.',
    solution:
      'Intégration d’animations et de transitions UI réactives sur les sections principales du site (accueil, présentation du club, mur des partenaires « Trusted by » et grille interactive des membres).',
    solutionEn:
      'Implemented responsive UI animations and smooth motion transitions across key website sections, including the hero, club showcase, partner wall, and interactive members gallery.',
    metrics: [
      { value: 'CSE.CLUB', label: 'Site officiel en production', labelEn: 'Live Production Website' },
      { value: 'Motion UI', label: 'Animations & transitions fluides', labelEn: 'Interactive UI Animations' },
      { value: 'Est. 2008', label: 'Club Scientifique de l’ESI', labelEn: 'Scientific Club of ESI' },
    ],
    gallerySections: [
      {
        label: 'VITRINE OFFICIELLE & SECTIONS ANIMÉES (CSE.CLUB)',
        labelEn: 'OFFICIAL SHOWCASE & ANIMATED SECTIONS (CSE.CLUB)',
        layout: 'grid',
        images: [
          { src: '/screenshots/cse/01-hero.webp', caption: 'Hero — « Welcome to CSE, Where We Make Ideas into Reality »', captionEn: 'Hero — Welcome to CSE' },
          { src: '/screenshots/cse/02-about.webp', caption: 'Présentation « Get to know CSE » & Galerie Club', captionEn: 'Get to Know CSE & Showcase' },
          { src: '/screenshots/cse/03-trusted-by.webp', caption: 'Mur des Partenaires « Trusted by » & Slogan', captionEn: 'Trusted By Partners Wall' },
          { src: '/screenshots/cse/04-members-team.webp', caption: 'Grille Interactive des Membres & Profil CSE#17 President', captionEn: 'Interactive Members Grid & Profile Panel' },
        ],
      },
    ],
  },
  {
    slug: 'caa-2024',
    index: '12',
    title: 'CSE AROUND ALGERIA 24',
    shortTitle: 'CAA 2024',
    subtitle: 'Portail National Multi-Wilayas (+10 Wilayas) — Événement Technologique CSE',
    subtitleEn: 'National +10 Wilayas Tech Event Website — CSE Around Algeria 2nd Edition',
    location: 'Algérie · +10 Wilayas',
    year: '2024',
    status: 'Production',
    category: 'platforms',
    categoryLabel: 'Plateforme Événementielle',
    categoryLabelEn: 'Event Platform & Frontend',
    accentColor: '#84CC16',
    accentSoft: '#BEF264',
    role: 'Frontend Lead',
    roleEn: 'Frontend Team Lead',
    client: 'CSE — Club Scientifique de l’ESI',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Responsive UI', 'Interactive Carousels'],
    liveUrl: 'https://caa-2k24.cse.club/',
    heroImages: [
      '/screenshots/caa-2024/01-hero.webp',
      '/screenshots/caa-2024/03-wilayas.webp',
      '/screenshots/caa-2024/02-about.webp',
    ],
    summary:
      "Site officiel de la 2ᵉ édition de CSE Around Algeria (31 Mars 2024), un événement national simultané réunissant des clubs et étudiants dans plus de 10 wilayas autour d'ateliers (Data Science, Web, Mobile, Design, Photographie). Piloté en tant que Frontend Lead de l'équipe de développement.",
    summaryEn:
      'Official website for the 2nd edition of CSE Around Algeria (March 31, 2024), a simultaneous nationwide tech event uniting clubs and students across 10+ wilayas for workshops in Data Science, Web, Mobile, Design, and Photography. Led frontend development as Frontend Team Lead.',
    challenge:
      "Coordonner l'équipe frontend pour livrer dans les délais un portail national clair et engageant présentant les 10+ wilayas participantes, le programme des ateliers, les partenaires et le parcours d'inscription.",
    challengeEn:
      'Coordinate the frontend team to ship on schedule an engaging nationwide portal showcasing 10+ participating wilayas, multi-track workshops, partners, and registration.',
    solution:
      'Architecture frontend modulaire et responsive avec section carte héroïque, carrousel interactif des wilayas (Alger, Chlef, Blida, Sétif, Tébessa, Sidi Bel Abbès, Boumerdès…), présentation des ateliers et portail d’inscription.',
    solutionEn:
      'Delivered a modular, responsive frontend featuring a map-styled hero banner, interactive wilayas showcase carousel, workshop sections, FAQ, and registration call-to-action.',
    metrics: [
      { value: '+10 Wilayas', label: 'Édition nationale simultanée', labelEn: 'Simultaneous National Edition' },
      { value: 'Frontend Lead', label: 'Pilotage équipe & architecture UI', labelEn: 'Team & UI Architecture Lead' },
      { value: '5 Tracks', label: 'Data · Web · Mobile · Design · Photo', labelEn: 'Data · Web · Mobile · Design · Photo' },
    ],
    gallerySections: [
      {
        label: 'PORTAIL OFFICIEL CSE AROUND ALGERIA 2024',
        labelEn: 'CSE AROUND ALGERIA 2024 PORTAL',
        layout: 'grid',
        images: [
          { src: '/screenshots/caa-2024/01-hero.webp', caption: 'Hero — CSE Around Algeria 2024 (+10 Wilayas · 31 Mars)', captionEn: 'Hero — CSE Around Algeria 2024 (+10 Wilayas)' },
          { src: '/screenshots/caa-2024/02-about.webp', caption: 'À propos de CAA 2 — Ateliers & Communauté', captionEn: 'About CAA 2 — Simultaneous Workshops' },
          { src: '/screenshots/caa-2024/03-wilayas.webp', caption: 'Carrousel Interactif des +10 Wilayas Participantes', captionEn: 'Interactive +10 Wilayas Showcase Carousel' },
          { src: '/screenshots/caa-2024/04-contact.webp', caption: 'Section Contact & Réseaux CSE', captionEn: 'Contact & Social Channels Section' },
        ],
      },
    ],
  },
  {
    slug: 'open-source-day-2023',
    index: '13',
    title: 'OPEN SOURCE DAY 2023',
    shortTitle: 'OPEN SOURCE DAY',
    subtitle: 'Site Officiel Open Source Day (CSE × Yucca Labs) — Sections Sponsors & Footer',
    subtitleEn: 'Official Open Source Day Website (CSE × Yucca Labs) — Sponsors & Footer Sections',
    location: 'ESI Alger · Web',
    year: '2023',
    status: 'Production',
    category: 'platforms',
    categoryLabel: 'Site Web Événementiel',
    categoryLabelEn: 'Event Website & Frontend',
    accentColor: '#06B6D4',
    accentSoft: '#67E8F9',
    role: 'Contributeur Frontend (Sponsors & Footer)',
    roleEn: 'Frontend Contributor (Sponsors & Footer)',
    client: 'CSE × Yucca Labs',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Responsive UI'],
    liveUrl: 'https://open-source-day-2023.cse.club/',
    heroImages: [
      '/screenshots/open-source-day-2023/01-hero.webp',
      '/screenshots/open-source-day-2023/02-sponsors-about.webp',
      '/screenshots/open-source-day-2023/03-agenda.webp',
    ],
    summary:
      "Site officiel de l'événement Open Source Day organisé par le Club Scientifique de l'ESI (CSE) en partenariat avec Yucca Labs. Contribution à l'intégration frontend des sections Sponsors / Partenaires et Footer du site.",
    summaryEn:
      'Official website for Open Source Day hosted by the Scientific Club of ESI (CSE) in partnership with Yucca Labs. Contributed frontend implementation for the Sponsors/Partners section and site Footer.',
    challenge:
      'Intégrer de manière fidèle et responsive la mise en valeur des sponsors/partenaires et du pied de page dans la direction artistique éditoriale du site.',
    challengeEn:
      'Implement a responsive, pixel-faithful Sponsors/Partners showcase and Footer aligned with the event website’s code-editor visual identity.',
    solution:
      'Développement des composants UI de la section Sponsors (« Brought to you by ») et du Footer avec alignement multi-écrans et intégration fluide au reste de la page.',
    solutionEn:
      'Built responsive UI components for the Sponsors (“Brought to you by”) showcase and Footer section, integrated seamlessly into the event landing page.',
    metrics: [
      { value: 'CSE × Yucca', label: 'Événement Open Source ESI', labelEn: 'ESI Open Source Event' },
      { value: 'Sponsors & Footer', label: 'Sections UI développées', labelEn: 'UI Sections Built' },
      { value: 'Production', label: 'En ligne sur cse.club', labelEn: 'Live on cse.club' },
    ],
    gallerySections: [
      {
        label: 'SITE OFFICIEL OPEN SOURCE DAY (CSE.CLUB)',
        labelEn: 'OPEN SOURCE DAY OFFICIAL WEBSITE',
        layout: 'grid',
        images: [
          { src: '/screenshots/open-source-day-2023/01-hero.webp', caption: 'Hero — Welcome To The Open Source Day (ESI Algiers)', captionEn: 'Hero — Welcome To The Open Source Day' },
          { src: '/screenshots/open-source-day-2023/02-sponsors-about.webp', caption: 'Section Sponsors « Brought to you by CSE × Yucca Labs » & Présentation', captionEn: 'Sponsors Section (CSE × Yucca Labs) & Overview' },
          { src: '/screenshots/open-source-day-2023/03-agenda.webp', caption: 'Agenda Style Éditeur de Code (Open_source_day_agenda.opd)', captionEn: 'Code-Editor Styled Event Agenda' },
        ],
      },
    ],
  },
];

export const EVENTS_SHOWCASE: EventItem[] = [
  { id: 'adf-1', title: 'Algiers Design Forum', date: '10 Oct 2026', dateEn: '10 Oct 2026', image: '/events/adf.webp' },
  { id: 'dh3-1', title: 'DataHack 3', date: 'Fév 2026', dateEn: 'Feb 2026', image: '/events/dh3-1.webp' },
  { id: 'dh3-2', title: 'DataHack 3', date: 'Fév 2026', dateEn: 'Feb 2026', image: '/events/dh3-2.webp' },
  { id: 'wd25', title: 'Welcome Day 25', date: 'Nov 2025', dateEn: 'Nov 2025', image: '/events/wd25.webp' },
  { id: 'ccc-1', title: 'CSE Coding Contest', date: 'Juin 2025', dateEn: 'June 2025', image: '/events/ccc-1.webp' },
  { id: 'ccc-2', title: 'CSE Coding Contest', date: 'Juin 2025', dateEn: 'June 2025', image: '/events/ccc-2.webp' },
  { id: 'haick', title: 'HAICK', date: 'Juin 2025', dateEn: 'June 2025', image: '/events/haick.webp' },
  { id: 'dh2-1', title: 'DataHack 2', date: 'Fév 2025', dateEn: 'Feb 2025', image: '/events/dh2-1.webp' },
  { id: 'dh2-2', title: 'DataHack 2', date: 'Fév 2025', dateEn: 'Feb 2025', image: '/events/dh2-2.webp' },
  { id: 'dh2-3', title: 'DataHack 2', date: 'Fév 2025', dateEn: 'Feb 2025', image: '/events/dh2-3.webp' },
  { id: 'hackin7', title: 'Hack!n 7', date: 'Fév 2025', dateEn: 'Feb 2025', image: '/events/hackin7.webp' },
  { id: 'wd24-1', title: 'Welcome Day 24', date: 'Nov 2024', dateEn: 'Nov 2024', image: '/events/wd24-1.webp' },
  { id: 'wd24-2', title: 'Welcome Day 24', date: 'Nov 2024', dateEn: 'Nov 2024', image: '/events/wd24-2.webp' },
  { id: 'devfest', title: 'DevFest Algiers', date: 'Sept 2024', dateEn: 'Sept 2024', image: '/events/devfest.webp' },
  { id: 'devsprint2', title: 'DevSprint 2', image: '/events/devsprint2.webp' },
  { id: 'devsprint1', title: 'DevSprint 1', image: '/events/devsprint1.webp' },
  { id: 'ghack', title: 'G-Hack', date: 'Mars 2024', dateEn: 'Mar 2024', image: '/events/ghack.webp' },
  { id: 'datahack1', title: 'DataHack 1', date: 'Fév 2024', dateEn: 'Feb 2024', image: '/events/datahack1.webp' },
  { id: 'hackin6-1', title: 'Hack!n 6', date: 'Fév 2024', dateEn: 'Feb 2024', image: '/events/hackin6-1.webp' },
  { id: 'hackin6-2', title: 'Hack!n 6', date: 'Fév 2024', dateEn: 'Feb 2024', image: '/events/hackin6-2.webp' },
  { id: 'opensource', title: 'Open Source Day', date: 'Fév 2024', dateEn: 'Feb 2024', image: '/events/opensource.webp' },
  { id: 'chessbreak', title: 'Chess Break', date: 'Déc 2023', dateEn: 'Dec 2023', image: '/events/chessbreak.webp' },
  { id: 'hackin5', title: 'Hack!n 5', date: 'Fév 2023', dateEn: 'Feb 2023', image: '/events/hackin5.webp' },
];
