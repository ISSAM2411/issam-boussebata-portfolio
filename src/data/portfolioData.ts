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
  category: string;
  categoryEn: string;
  year: string;
  location: string;
  role: string;
  roleEn: string;
  description: string;
  descriptionEn: string;
  image: string;
  url?: string;
  slugLink?: string;
  tag: string;
}

export const PROFILE = {
  fullName: 'BOUSSEBATA ISSAM',
  firstName: 'ISSAM',
  lastName: 'BOUSSEBATA',
  roleFr: 'Ingénieur Logiciel & Développeur Full-Stack',
  roleEn: 'Software Engineer & Full-Stack Developer',
  taglineFr:
    "Étudiant en 4ᵉ année à l'ESI Alger · Président du Club Scientifique CSE · Développeur Frontend chez Ourquilane · Architecte de plateformes Web, 3D, Temps Réel & Desktop",
  taglineEn:
    '4th Year Student at Higher National School of Computer Science (ESI) · President of CSE Club · Frontend Developer at Ourquilane · Full-Stack & Real-Time Systems Engineer',
  bio1Fr:
    "Ingénieur logiciel passionné et étudiant en 4ᵉ année à l'École Nationale Supérieure d'Informatique (ESI Alger), je conçois des systèmes complets allant d'interfaces interactives haute fidélité (React, Next.js, Three.js, GSAP) jusqu'aux architectures backend robustes (Laravel, Node.js, WebSockets, Electron).",
  bio1En:
    "I'm a passionate software engineer and 4th-year student at the Higher National School of Computer Science (ESI). With a strong foundation in both frontend and backend technologies, I specialize in crafting high-impact web, real-time, and desktop solutions.",
  bio2Fr:
    "En tant que Président du Club Scientifique de l'ESI (CSE) et développeur chez Ourquilane et GTS, je combine rigueur technique, leadership d'équipe et sens du design produit pour livrer des plateformes utilisées en conditions réelles par des milliers de participants et d'entreprises.",
  bio2En:
    'Serving as President of the CSE Club at ESI and building production platforms at Ourquilane & GTS, I combine engineering rigor with leadership and editorial craft to ship systems used in real-world international events and enterprise operations.',
  photo: '/legacy/issam.jpg',
  location: 'Algiers, Algeria',
  email: 'i.boussebata@gts-algeria.com',
  github: 'https://github.com/ISSAM2411',
  githubHandle: 'github.com/ISSAM2411',
  linkedin: 'https://www.linkedin.com/in/issam-boussebata/',
  linkedinHandle: 'linkedin.com/in/issam-boussebata',
};

export const TIMELINE = {
  education: [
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
      period: '2025 — 2026',
      title: 'Ingénieur Full-Stack & Systèmes — Projets GTS & Freelance',
      titleEn: 'Full-Stack & Systems Engineer — GTS & Freelance',
      desc: 'Conception et mise en production complète de CIEM 2026, ABM Barcelona 2026, ADF 2026, ClubKit (3D), VesselTrack Live (AIS/GFW) et GTS Mailing (Electron).',
      descEn: 'End-to-end engineering & cPanel CI/CD deployment of CIEM 2026, ABM Barcelona 2026, ADF 2026, ClubKit 3D, VesselTrack AIS, and GTS Mailing Electron.',
    },
    {
      period: 'Nov 2024 — Présent',
      title: 'Frontend Developer — Ourquilane',
      titleEn: 'Frontend Developer — Ourquilane',
      desc: 'Développement d’interfaces web modernes, composants réactifs et intégration UI/UX performante.',
      descEn: 'Building modern frontend architectures and responsive user experiences at Ourquilane.',
    },
    {
      period: 'Juil — Sep 2024',
      title: 'Stagiaire Frontend Developer — Ourquilane',
      titleEn: 'Frontend Developer Intern — Ourquilane',
      desc: 'Stage immersif de 3 mois en développement frontend React / TypeScript.',
      descEn: '3-month internship as Frontend Developer.',
    },
  ],
};

export const SKILLS_GROUPS = [
  {
    group: 'Frontend & Motion',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Three.js', 'GSAP', 'Angular', 'Flutter', 'Dart'],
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
      '/screenshots/ciem/thumbnail.jpg',
      '/screenshots/ciem/01-hero.png',
      '/screenshots/ciem/04-speakers.png',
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
          { src: '/screenshots/ciem/01-hero.png', caption: 'Hero — 4ᵉ Édition CIEM 2026', captionEn: 'Hero — 4th Edition CIEM 2026' },
          { src: '/screenshots/ciem/02-about.png', caption: 'À propos & Co-organisateurs GTS × WTCA', captionEn: 'About & Co-organizers GTS × WTCA' },
          { src: '/screenshots/ciem/03-themes.png', caption: '4 Axes Thématiques Maritimes', captionEn: '4 Maritime Strategic Pillars' },
          { src: '/screenshots/ciem/04-speakers.png', caption: 'Grille des Intervenants & Experts', captionEn: 'Speakers & Experts Showcase' },
          { src: '/screenshots/ciem/05-programme.png', caption: 'Timeline du Programme Officiel', captionEn: 'Official Schedule Timeline' },
          { src: '/screenshots/ciem/06-sponsors-partners.png', caption: 'Sponsors & Partenaires Institutionnels', captionEn: 'Sponsors & Institutional Partners' },
        ],
      },
      {
        label: 'PORTAILS D’INSCRIPTION, EXPOSANTS & FEEDBACK',
        labelEn: 'REGISTRATION, EXHIBITORS & FEEDBACK PORTALS',
        layout: 'grid',
        images: [
          { src: '/screenshots/ciem/07-inscription.png', caption: 'Inscription Entreprise Multi-Délégués + PDF A4', captionEn: 'Multi-Delegate Registration + A4 PDF' },
          { src: '/screenshots/ciem/08-exposer.png', caption: 'Portail Réservation de Stands Exposants', captionEn: 'Exhibitor Stand Reservation Portal' },
          { src: '/screenshots/ciem/09-vip.png', caption: 'Accréditation VIP, Officiels & Presse', captionEn: 'VIP, Officials & Press Accreditation' },
          { src: '/screenshots/ciem/11-upload-bulletin.png', caption: 'Dépôt Sécurisé du Bulletin Signé', captionEn: 'Token-Secured Signed Bulletin Upload' },
          { src: '/screenshots/ciem/10-feedback.png', caption: 'Questionnaire Satisfaction Post-Événement', captionEn: 'Post-Event Satisfaction Survey' },
        ],
      },
    ],
  },
  {
    slug: 'clubkit-ecommerce',
    index: '02',
    title: 'CLUBKIT 3D',
    shortTitle: 'CLUBKIT',
    subtitle: 'Marketplace E-Commerce Multi-Clubs, Configurateur WebGL 3D & Sponsoring',
    subtitleEn: 'Multi-Club Sports E-Commerce, Three.js 3D Kit Configurator & Sponsor Simulator',
    location: 'France · Multi-Clubs',
    year: '2026',
    status: 'Completed',
    category: 'ecommerce',
    categoryLabel: 'E-Commerce & WebGL 3D',
    categoryLabelEn: 'E-Commerce & WebGL 3D',
    accentColor: '#10B981',
    accentSoft: '#6EE7B7',
    role: 'Full-Stack & 3D Graphics',
    roleEn: 'Full-Stack & WebGL 3D Engineer',
    client: 'Plateforme Clubs Sportifs Amateurs',
    stack: ['React 19', 'TypeScript', 'Vite 8', 'Tailwind CSS 4', 'Three.js', 'Laravel 13', 'Sanctum', 'MySQL'],
    githubUrl: 'https://github.com/ISSAM2411/clubkit-ecommerce-sport',
    heroImages: [
      '/screenshots/clubkit/01-home-hero.png',
      '/screenshots/clubkit/08-product-customization.png',
      '/screenshots/clubkit/15-sponsor-simulator.png',
    ],
    summary:
      "Marketplace full-stack dédiée aux clubs sportifs amateurs : chaque club dispose d'une boutique officielle personnalisée à ses couleurs, les familles peuvent s'équiper en un clic avec transparence totale sur la somme reversée au club, et les sponsors locaux simulent en direct leur logo sur les maillots.",
    summaryEn:
      'Full-stack marketplace empowering amateur sports clubs to launch branded storefronts, sell customized kits with transparent club fundraising, equip whole families in one click, and connect with local corporate sponsors via a live jersey logo simulator.',
    challenge:
      'Offrir une personnalisation de maillots réaliste (3D WebGL + flocage nom/numéro SVG) tout en calculant avec exactitude la répartition financière entre coût de production, commission plateforme, suppléments flocage et reversement club/sponsor.',
    challengeEn:
      'Deliver realistic real-time kit customization (Three.js 3D + SVG flocage) alongside transparent multi-party financial splits across production cost, platform commission, flocage fees, and club/sponsor payouts.',
    solution:
      "Développement d'un moteur Three.js procédural (maillage torse/col/manches + CanvasTexture 1024×512), d'un calculateur backend unifié (`ContributionCalculator`), et de 4 espaces complets (Acheteur/Famille, Dashboard Club, Simulateur Sponsor, Pilotage Admin + export CSV).",
    solutionEn:
      'Engineered a procedural Three.js kit renderer with 1024×512 dynamic CanvasTexture, a unified backend `ContributionCalculator`, and 4 dedicated workspaces: Family Storefront, Club Financial Dashboard, Sponsor Visual Simulator, and Platform Admin.',
    metrics: [
      { value: 'Three.js', label: 'Prévisualisation 3D WebGL', labelEn: 'Real-Time 3D WebGL Preview' },
      { value: '4 Espaces', label: 'Acheteur · Club · Sponsor · Admin', labelEn: 'Buyer · Club · Sponsor · Admin' },
      { value: '100%', label: 'Transparence contribution club', labelEn: 'Transparent Club Payouts' },
      { value: 'PHPUnit', label: 'Tests API & CI/CD cPanel', labelEn: 'Automated Tests & CI/CD' },
    ],
    featuredInBento: true,
    bentoSpan: 'half',
    gallerySections: [
      {
        label: 'MARKETPLACE & PARCOURS FAMILLE',
        labelEn: 'MARKETPLACE & FAMILY STOREFRONT',
        layout: 'grid',
        images: [
          { src: '/screenshots/clubkit/01-home-hero.png', caption: 'Accueil Marketplace & Compteur Contributions', captionEn: 'Marketplace Hero & Club Ticker' },
          { src: '/screenshots/clubkit/02-home-clubs-family.png', caption: 'Clubs Partenaires & Bannière Famille', captionEn: 'Featured Clubs & Family Banner' },
          { src: '/screenshots/clubkit/03-home-kits-sponsor.png', caption: 'Top Ventes & Appel aux Sponsors Locaux', captionEn: 'Popular Kits & Sponsor CTA' },
          { src: '/screenshots/clubkit/04-category-maillots.png', caption: 'Catalogue par Catégorie (Maillots)', captionEn: 'Category Catalog View' },
          { src: '/screenshots/clubkit/05-clubs-directory.png', caption: 'Annuaire Multi-Critères des Clubs', captionEn: 'Multi-Criteria Clubs Directory' },
          { src: '/screenshots/clubkit/06-club-shop.png', caption: 'Boutique Officielle FC Avenir Lyon', captionEn: 'FC Avenir Lyon Storefront' },
          { src: '/screenshots/clubkit/07-club-family-pack.png', caption: 'Module « Équiper Toute la Famille »', captionEn: 'One-Click Family Recommendations' },
          { src: '/screenshots/clubkit/08-product-customization.png', caption: 'Personnalisation Flocage Face/Dos (BENZEMA #10)', captionEn: 'Live Flocage Customization' },
          { src: '/screenshots/clubkit/09-cart-checkout.png', caption: 'Panier Transparent & Détail Reversé', captionEn: 'Transparent Cart & Checkout' },
          { src: '/screenshots/clubkit/10-order-tracking.png', caption: 'Suivi Logistique Commande (CMD-2026)', captionEn: 'Live Order Tracking Timeline' },
        ],
      },
      {
        label: 'DASHBOARD CLUB, SIMULATEUR SPONSOR & ADMIN',
        labelEn: 'CLUB DASHBOARD, SPONSOR SIMULATOR & ADMIN',
        layout: 'grid',
        images: [
          { src: '/screenshots/clubkit/11-club-dashboard-finances.png', caption: 'Espace Club — Finances & Revenus Temps Réel', captionEn: 'Club Space — Financial KPIs' },
          { src: '/screenshots/clubkit/12-club-dashboard-design.png', caption: 'Espace Club — Configurateur Design & Produits', captionEn: 'Club Space — Boutique Designer' },
          { src: '/screenshots/clubkit/13-club-dashboard-teams.png', caption: 'Espace Club — Gestion des Équipes', captionEn: 'Club Space — Teams Management' },
          { src: '/screenshots/clubkit/14-club-dashboard-sponsors.png', caption: 'Espace Club — Validation Demandes Sponsors', captionEn: 'Club Space — Sponsor Approvals' },
          { src: '/screenshots/clubkit/15-sponsor-simulator.png', caption: 'Espace Sponsor — Simulateur Visuel Logo', captionEn: 'Sponsor Space — Logo Simulator' },
          { src: '/screenshots/clubkit/16-sponsor-requests.png', caption: 'Espace Sponsor — Suivi Commandes Sponsorisées', captionEn: 'Sponsor Space — Requests Tracker' },
          { src: '/screenshots/clubkit/17-admin-overview.png', caption: 'Admin — Pilotage GMV & Clubs', captionEn: 'Admin — Platform GMV & Clubs' },
          { src: '/screenshots/clubkit/18-admin-sponsors.png', caption: 'Admin — Validation des Sponsors', captionEn: 'Admin — Sponsors Verification' },
          { src: '/screenshots/clubkit/19-admin-payouts.png', caption: 'Admin — Gestion des Virements Clubs', captionEn: 'Admin — Club Payouts Ledger' },
          { src: '/screenshots/clubkit/20-admin-logistics.png', caption: 'Admin — Suivi Logistique Global', captionEn: 'Admin — Order & Sponsor Logistics' },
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
    heroImages: [
      '/screenshots/tracking/01-radar-cockpit.png',
      '/screenshots/tracking/02-vessel-detail-weather.png',
      '/screenshots/tracking/04-gfw-iuu-insights-top.png',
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
          { src: '/screenshots/tracking/01-radar-cockpit.png', caption: 'Cockpit Radar VTS — Détroit de Gibraltar & Flux AIS Live', captionEn: 'VTS Radar Cockpit — Strait of Gibraltar Live AIS' },
          { src: '/screenshots/tracking/02-vessel-detail-weather.png', caption: 'Fiche Technique CORONA SEA, Météo Marine Open-Meteo & Sillage', captionEn: 'CORONA SEA Technical Sheet, Marine Weather & Trail' },
        ],
      },
      {
        label: 'REGISTRE MONDIAL GFW v3 & AUDIT RISQUE IUU',
        labelEn: 'GFW v3 VESSEL REGISTRY & IUU AUDIT CONSOLE',
        layout: 'grid',
        images: [
          { src: '/screenshots/tracking/03-gfw-vessel-registry.png', caption: 'Recherche Multi-Registres GFW v3 (« MAERSK »)', captionEn: 'GFW v3 Multi-Registry Search' },
          { src: '/screenshots/tracking/04-gfw-iuu-insights-top.png', caption: 'Calcul d’Indice de Risque IUU & Couverture AIS', captionEn: 'IUU Risk Index & AIS Blackout KPIs' },
          { src: '/screenshots/tracking/05-gfw-iuu-audit-table.png', caption: 'Rapport Détaillé Due Diligence & Export Audit', captionEn: 'Detailed Due Diligence Audit Table' },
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
      '/screenshots/abm/01-hero.png',
      '/screenshots/abm/08-questions.png',
      '/screenshots/abm/09-moderateur.png',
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
          { src: '/screenshots/abm/01-hero.png', caption: 'Hero Bilatéral Algérie–Espagne', captionEn: 'Bilateral Hero — Barcelona 2026' },
          { src: '/screenshots/abm/02-mission-pillars.png', caption: 'Présentation de la Mission & 4 Piliers', captionEn: 'Mission Overview & 4 B2B Pillars' },
          { src: '/screenshots/abm/03-opportunities.png', caption: 'Avantages & Matchmaking B2B', captionEn: 'Matchmaking Benefits' },
          { src: '/screenshots/abm/04-speakers.png', caption: 'Intervenants d’Honneur', captionEn: 'Keynote Speakers' },
          { src: '/screenshots/abm/05-programme-partners.png', caption: 'Programme & Partenaires Officiels', captionEn: 'Schedule & Institutional Partners' },
          { src: '/screenshots/abm/06-inscription.png', caption: 'Portail Inscription Entreprises', captionEn: 'Registration Portal' },
          { src: '/screenshots/abm/07-upload-bulletin.png', caption: 'Dépôt du Bulletin Signé', captionEn: 'Signed Bulletin Upload' },
        ],
      },
      {
        label: 'INTERACTION SALLE EN DIRECT (Q&A PANELS)',
        labelEn: 'LIVE PANEL Q&A',
        layout: 'grid',
        images: [
          { src: '/screenshots/abm/08-questions.png', caption: 'Portail Public /questions — Envoi de questions par QR', captionEn: 'Public Q&A Portal (/questions)' },
          { src: '/screenshots/abm/09-moderateur.png', caption: 'Console Modérateur Temps Réel (/moderateur)', captionEn: 'Real-Time Moderator Console (/moderateur)' },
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
    heroImages: [
      '/screenshots/gts-mailing/02-editeur-campagne.png',
      '/screenshots/gts-mailing/04-suivi-journaux.png',
      '/screenshots/gts-mailing/05-statistiques-clics.png',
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
          { src: '/screenshots/gts-mailing/01-accueil-campagnes.png', caption: 'Accueil — Création, Ouverture & Duplication de Campagnes', captionEn: 'Launcher — Create, Open & Duplicate Campaigns' },
          { src: '/screenshots/gts-mailing/02-editeur-campagne.png', caption: 'Éditeur Multi-Comptes Outlook & Design HTML en direct', captionEn: 'Multi-Account Editor & Live HTML Builder' },
          { src: '/screenshots/gts-mailing/03-base-contacts.png', caption: 'Base de Contacts Segmentée par Tags & Synchro cPanel', captionEn: 'Segmented Contacts DB & cPanel Sync' },
        ],
      },
      {
        label: 'MONITORING, DÉLIVRABILITÉ & ANALYTICS HOT LEADS',
        labelEn: 'LIVE MONITORING, DELIVERABILITY & HOT LEADS',
        layout: 'grid',
        images: [
          { src: '/screenshots/gts-mailing/04-suivi-journaux.png', caption: 'Suivi Temps Réel par Tranches Horaires & Journaux', captionEn: 'Batch Scheduler & Real-Time Logs' },
          { src: '/screenshots/gts-mailing/05-statistiques-clics.png', caption: 'Statistiques Ouvertures/Clics & Prospects Chauds', captionEn: 'Open/Click Analytics & Hot Leads' },
          { src: '/screenshots/gts-mailing/06-score-antispam.png', caption: 'Audit & Score Anti-Spam du Contenu (90/100)', captionEn: 'Content Anti-Spam Analyzer (90/100)' },
          { src: '/screenshots/gts-mailing/08-parametres-envoi-dark.png', caption: 'Paramètres d’Envoi, Quotas & Mode Sombre', captionEn: 'Sending Quotas & Dark Theme' },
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
      '/screenshots/adf/thumbnail.jpg',
      '/screenshots/adf/01-hero.png',
      '/screenshots/adf/03-speakers.png',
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
          { src: '/screenshots/adf/01-hero.png', caption: 'Hero — Palais de la Culture Moufdi-Zakaria', captionEn: 'Editorial Hero — Algiers' },
          { src: '/screenshots/adf/02-about.png', caption: 'Section « Penser le design autrement »', captionEn: 'About — Rethinking Design' },
          { src: '/screenshots/adf/03-speakers.png', caption: 'Carrousel Intervenants (Aric Chen, Zaha Hadid Foundation…)', captionEn: 'Speakers Carousel (Aric Chen & Guests)' },
          { src: '/screenshots/adf/04-programme.png', caption: 'Programme de la Journée', captionEn: 'Full-Day Forum Schedule' },
          { src: '/screenshots/adf/05-partners.png', caption: 'Sponsors & Partenaires Médias', captionEn: 'Sponsors & Media Partners' },
          { src: '/screenshots/adf/06-inscription.png', caption: 'Portail Inscription', captionEn: 'Registration Portal' },
          { src: '/screenshots/adf/07-feedback.png', caption: 'Formulaire de Satisfaction', captionEn: 'Participant Feedback Form' },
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
    heroImages: ['/legacy/projects/sonatrach_first.svg', '/legacy/projects/sonatrach_second.svg'],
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
        label: 'INTERFACES & TABLEAUX DE BORD',
        labelEn: 'PLATFORM INTERFACES',
        layout: 'grid',
        images: [
          { src: '/legacy/projects/sonatrach_first.svg', caption: 'Vue principale & Dashboard analytique', captionEn: 'Primary Dashboard Interface' },
          { src: '/legacy/projects/sonatrach_second.svg', caption: 'Module de suivi opérationnel', captionEn: 'Operations Tracking Module' },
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
  {
    slug: 'easy-way',
    index: '11',
    title: 'EASY WAY',
    shortTitle: 'EASY WAY',
    subtitle: 'Application Mobile de Navigation Urbaine & Évaluation de Trajets',
    subtitleEn: 'Mobile Urban Navigation & Route Evaluation App',
    location: 'Mobile · React Native',
    year: '2023',
    status: 'Completed',
    category: 'academic',
    categoryLabel: 'Application Mobile',
    categoryLabelEn: 'Mobile App',
    accentColor: '#EC4899',
    accentSoft: '#F9A8D4',
    role: 'Mobile Developer',
    roleEn: 'Mobile Developer',
    client: 'Projet Mobilité Urbaine',
    stack: ['React Native', 'Google Maps API', 'Firebase', 'Node.js'],
    heroImages: ['/legacy/events/Haick24.JPG'],
    summary:
      "Application mobile de navigation intelligente permettant d'optimiser et d'évaluer les trajets urbains grâce à l'intégration de Google Maps API et la synchronisation Firebase.",
    summaryEn:
      'Cross-platform mobile application for urban route optimization and community trip evaluation built with React Native, Google Maps API, and Firebase.',
    challenge:
      "Croiser les données cartographiques Google Maps avec des retours d'expérience communautaires en mobilité urbaine.",
    challengeEn:
      'Combine Google Maps routing with real-time community trip ratings on mobile.',
    solution:
      'Application React Native connectée à Google Maps SDK, Firebase Auth/Firestore et services Node.js.',
    solutionEn:
      'React Native client integrated with Google Maps SDK, Firebase, and Node.js backend services.',
    metrics: [
      { value: 'React Native', label: 'Application iOS & Android', labelEn: 'Cross-Platform Mobile' },
      { value: 'Google Maps', label: 'Routage & géolocalisation', labelEn: 'Maps & Geolocation' },
    ],
    gallerySections: [
      {
        label: 'CONTEXTE & MOBILITÉ',
        labelEn: 'MOBILE NAVIGATION CONTEXT',
        layout: 'single',
        images: [{ src: '/legacy/events/Haick24.JPG', caption: 'Écosystème mobile & hackathons mobilité', captionEn: 'Mobile & Hackathon Ecosystem' }],
      },
    ],
  },
];

export const EVENTS_SHOWCASE: EventItem[] = [
  {
    id: 'ciem',
    title: 'CIEM 2026',
    category: 'INTERNATIONAL CONFERENCE',
    categoryEn: 'INTERNATIONAL CONFERENCE',
    year: '2026',
    location: 'Hyatt Regency · Alger',
    role: 'Plateforme Complète & App Desktop',
    roleEn: 'Full-Stack Platform & Offline Desktop',
    description: "4ᵉ Conférence Internationale sur l'Économie Maritime — GTS × WTC Algiers.",
    descriptionEn: '4th International Maritime Economy Conference — GTS × WTC Algiers.',
    image: '/screenshots/ciem/thumbnail.jpg',
    url: 'https://ciem2026.gts-algeria.com/',
    slugLink: '/work/ciem-2026',
    tag: 'PRODUCTION',
  },
  {
    id: 'abm',
    title: 'ABM BARCELONA',
    category: 'BILATERAL B2B MISSION',
    categoryEn: 'BILATERAL B2B MISSION',
    year: '2026',
    location: 'Barcelone · Espagne',
    role: 'Plateforme B2B & Live Panel Q&A',
    roleEn: 'B2B Platform & Live Panel Q&A',
    description: 'Algeria Business Meetings — Rencontres d’affaires Algérie–Espagne.',
    descriptionEn: 'Algeria Business Meetings — Algeria–Spain Bilateral Matchmaking.',
    image: '/screenshots/abm/01-hero.png',
    url: 'https://abm2026.gts-algeria.com/',
    slugLink: '/work/abm-barcelona-2026',
    tag: 'LIVE Q&A',
  },
  {
    id: 'adf',
    title: 'ALGIERS DESIGN FORUM',
    category: 'DESIGN & ARCHITECTURE',
    categoryEn: 'DESIGN & ARCHITECTURE',
    year: '2026',
    location: 'Palais de la Culture · Alger',
    role: 'Web, Admin, Data Pipeline & Secours QR',
    roleEn: 'Web, Admin, Data Pipeline & Offline QR',
    description: '528 participants uniques · 300+ agences & universités · Aric Chen & invités.',
    descriptionEn: '528 unique attendees · 300+ agencies & universities · Aric Chen & guests.',
    image: '/screenshots/adf/thumbnail.jpg',
    url: 'https://forumdesign.gts-algeria.com/index.html',
    slugLink: '/work/adf-2026',
    tag: '528 PARTICIPANTS',
  },
  {
    id: 'haick24',
    title: 'HAICK 24',
    category: 'AI & DATA HACKATHON',
    categoryEn: 'AI & DATA HACKATHON',
    year: '2024',
    location: 'ESI Alger · CSE Club',
    role: 'Président & Organisation CSE',
    roleEn: 'CSE Club Leadership & Tech',
    description: 'Compétition nationale d’intelligence artificielle et de science des données au CSE.',
    descriptionEn: 'National AI & Data Science Hackathon hosted by CSE Club at ESI.',
    image: '/legacy/events/Haick24.JPG',
    tag: 'CSE CLUB',
  },
  {
    id: 'devfest',
    title: 'DEVFEST ALGIERS',
    category: 'DEVELOPER CONFERENCE',
    categoryEn: 'DEVELOPER CONFERENCE',
    year: '2025',
    location: 'Alger · GDG & CSE',
    role: 'Communauté & Leadership',
    roleEn: 'Community Leadership',
    description: 'Rencontre majeure des développeurs, conférences cloud, IA et génie logiciel.',
    descriptionEn: 'Flagship developer festival featuring cloud, AI, and software engineering talks.',
    image: '/legacy/events/Devfest25.JPG',
    tag: 'COMMUNITY',
  },
  {
    id: 'datahack',
    title: 'DATAHACK',
    category: 'DATA SCIENCE CHALLENGE',
    categoryEn: 'DATA SCIENCE CHALLENGE',
    year: '2024',
    location: 'ESI Alger · CSE Club',
    role: 'Organisation & Coaching',
    roleEn: 'Organization & Tech Mentoring',
    description: 'Hackathon intensif autour du machine learning et de la visualisation de données.',
    descriptionEn: 'Intensive machine learning and data engineering hackathon.',
    image: '/legacy/events/Datahack2.JPG',
    tag: 'DATA / AI',
  },
  {
    id: 'hackin',
    title: 'HACK!N',
    category: 'INNOVATION SPRINT',
    categoryEn: 'INNOVATION SPRINT',
    year: '2024',
    location: 'ESI Alger',
    role: 'Équipe CSE Club',
    roleEn: 'CSE Club Team',
    description: 'Sprint d’innovation produit et prototypage rapide en équipe.',
    descriptionEn: 'Rapid product prototyping and software engineering hackathon.',
    image: '/legacy/events/Hackin7.JPG',
    tag: 'HACKATHON',
  },
  {
    id: 'opensource',
    title: 'OPEN SOURCE DAY',
    category: 'WORKSHOPS & CONFERENCES',
    categoryEn: 'WORKSHOPS & CONFERENCES',
    year: '2024',
    location: 'ESI Alger',
    role: 'Initiatives Open Source CSE',
    roleEn: 'CSE Open Source Initiative',
    description: 'Promotion des outils libres, contributions Git et culture open source.',
    descriptionEn: 'Workshops and talks promoting open-source culture and engineering collaboration.',
    image: '/legacy/events/opensource.jpg',
    tag: 'OPEN SOURCE',
  },
];
