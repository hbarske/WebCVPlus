// Tout le contenu du site est ici : modifiez ce fichier pour mettre à jour le CV,
// sans toucher aux composants.

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://webcvplus.vercel.app';

export const profile = {
  name: 'Harald Barske',
  initials: 'HB',
  role: 'Chef de projet · BA · Citizen dev',
  title: 'Chef de projet IT et Business Analyst',
  location: 'Genève, Suisse',
  email: 'harald.barske@mail.ch',
  linkedin: 'https://www.linkedin.com/in/harald-barske-8126623/',
  github: 'https://github.com/hbarske',
  certificationsShort: 'IPMA-D · ITIL 4 · PSM I · PSPO I',
  languagesShort: 'Français · Anglais · Allemand',
  description:
    "Chef de projet IPMA-D, business analyst et ingénieur EPFL : plus de 25 ans à transformer des processus complexes en solutions fiables et automatisées, de l'analyse du besoin au support en production.",
};

export const mailto = (subject = 'Prise de contact via votre site') =>
  `mailto:${profile.email}?subject=${encodeURIComponent(subject)}`;

export const navItems = [
  { n: '01', href: '/', label: 'Accueil', mission: 'Briefing' },
  { n: '02', href: '/profil', label: 'Profil', mission: 'Présentation' },
  { n: '03', href: '/experience', label: 'Expérience', mission: 'Expérience' },
  { n: '04', href: '/competences', label: 'Compétences', mission: 'Compétences' },
  { n: '05', href: '/contact', label: 'Contact', mission: 'Contact' },
];

export const stats = [
  { value: '25+', label: "années dans l'IT, dont 13 chez Reuters" },
  { value: '>1 h', label: 'de traitement manuel supprimé chaque jour chez les clients TREP-VA' },
  { value: '6', label: 'certifications : IPMA-D, ITIL 4, PSM I, PSPO I, Java, .NET' },
];

export const systems = [
  {
    icon: 'target',
    tag: 'CHEF DE PROJET',
    title: 'Cadrer',
    text: "Périmètre, chiffrage, risques et validation du financement, puis planification et coordination jusqu'au déploiement. Agile hybride, Scrum, HERMES.",
  },
  {
    icon: 'chart',
    tag: 'BUSINESS ANALYST',
    title: 'Analyser',
    text: "Ateliers avec les métiers, analyse du processus existant, recherche des causes d'erreurs : je transforme le besoin en solution réaliste.",
  },
  {
    icon: 'code',
    tag: 'CITIZEN DEVELOPER',
    title: 'Construire',
    text: "Java, C++, Python, TypeScript et outils IA (Copilot, Cursor) : je prototype et j'automatise moi-même ce que l'analyse a révélé.",
  },
];

export const telemetry = [
  { value: '25+', label: "ans d'expérience" },
  { value: '6', label: 'certifications' },
  { value: '4', label: 'secteurs explorés' },
  { value: '3', label: 'langues' },
];

export const fiche = [
  { label: 'Base', value: 'Genève, Suisse' },
  { label: 'Formation', value: 'Ingénieur EPFL en microtechnique', extra: 'Ingénieur ETS en génie électrique, EIG' },
  { label: 'Langues', value: 'Français natif · Anglais B2 · Allemand B2' },
  { label: 'Postes visés', value: 'Chef de projet IT · Business Analyst · IT Analyst · Solution Consultant' },
];

export const steps = [
  { n: '01', title: 'Comprendre', text: "Rencontrer les équipes métier et les utilisateurs, analyser le processus existant et l'origine des erreurs." },
  { n: '02', title: 'Cadrer', text: 'Définir le périmètre, estimer coûts, délais et risques, présenter la solution et obtenir son financement.' },
  { n: '03', title: 'Construire', text: "Planifier, coordonner les phases de réalisation et développer moi-même quand c'est le plus efficace." },
  { n: '04', title: 'Accompagner', text: "Déployer, former les utilisateurs et assurer le support L2/L3 jusqu'à l'adoption au quotidien." },
];

export const aptitudes = [
  'Gestion de projet agile hybride',
  'Facilitation de projet',
  'Communication',
  'Résolution de problèmes',
  'Travail en équipe',
  'Gestion des prestations de services',
  'Adaptabilité et dynamisme',
];

export const missions = [
  {
    tag: 'REUTERS · TREP-VA · JAVA',
    title: 'Automatisation et contrôle qualité des données de marché DSS',
    text: "Un traitement manuel quotidien bloquait des serveurs et échouait sur des données erronées. J'ai mené l'analyse, le chiffrage et la validation, puis développé la chaîne complète : collecte, contrôle, correction, archivage et publication.",
    kpis: [
      { value: '>1 h/jour', label: 'de travail manuel supprimé' },
      { value: '5–10', label: 'clients équipés' },
      { value: '50–100', label: 'utilisateurs servis' },
    ],
  },
  {
    tag: 'REUTERS · TREP-VA · BASH',
    title: 'Stratégie de conservation des données de marché',
    text: "Les archives tick-by-tick saturaient les disques des clients. Avec les responsables métier, j'ai défini une politique de rétention par granularité et automatisé l'agrégation et la purge, la nuit.",
    kpis: [
      { value: '÷20 à ÷10 000', label: 'volume stocké selon la granularité' },
      { value: '0', label: 'incident de saturation ensuite' },
    ],
  },
];

export const experiences = [
  {
    period: '05/2024 – 11/2026',
    title: 'Indépendant · Informatique, développement et IA',
    place: 'Genève',
    text: "Projets IA (prompting, ingénierie de projets IA), formations Scrum Product Owner et Scrum Master, TypeScript, React et Angular, cours intensif d'allemand (B2).",
    tags: ['Python', 'TypeScript', 'Copilot', 'Cursor', 'VS Code'],
  },
  {
    period: '02/2023 – 06/2023',
    title: 'Handylife SA · Développeur C++ et gestion de projet',
    place: 'Lausanne',
    text: "Nouvelles pages de l'application HPE (statistiques, vaccins), corrections et pipeline CI/CD. Mise en place d'outils de suivi de projet inspirés d'HERMES et d'une gestion des versions de la documentation, là où tout se faisait à la main. Support L2/L3.",
    tags: ['C++', 'C#', 'SQL', 'Jira', 'Git', 'ITIL'],
  },
  {
    period: '01/2019 – 05/2022',
    title: 'Multitel SA · Chef de projet et spécialiste EMM',
    place: 'Lonay',
    text: "Création de l'offre Enterprise Mobility Management : certifications, formation des équipes, avant-vente jusqu'aux premières ventes, puis configuration des profils clients et support. Réponses aux appels d'offres et partenariats (Apple, MobileIron, AirWatch, Samsung Knox).",
    tags: ['VMware UEM', 'Samsung Knox', 'Excel & VBA', "Appels d'offres"],
  },
  {
    period: '11/2015 – 03/2016',
    title: 'Fasteris · Projet LIMS',
    place: 'Plan-les-Ouates',
    text: "Évaluation de l'état technique du LIMS et de ses interfaces, documentation, présentation des étapes aux équipes et refactorisation du code PHP.",
    tags: ['PHP', 'GNU Bazaar'],
  },
  {
    period: '05/2000 – 05/2013',
    title: 'Reuters SA · Spécialiste solution EMEA',
    place: 'Genève',
    text: '13 ans sur les données de marché : développements backend Java (API, microservices, Spring), DLL C++ pour un indice publié multi-devises, comparateur boursier en Tcl/Tk, PoC de détection de fraude avec StreamBase. Tests, démonstrations, avant-vente et support L2/L3.',
    tags: ['Java', 'C++', 'SQL / PL-SQL', 'Spring', 'Linux / Solaris'],
  },
];

export const skillGroups = [
  {
    icon: 'target',
    title: 'Pilotage de projet',
    items: ['Agile hybride', 'Scrum (PSM I, PSPO I)', 'IPMA niveau D', 'HERMES', 'Planification et coordination', 'Chiffrage et risques', "Appels d'offres", 'Partenariats'],
  },
  {
    icon: 'chart',
    title: 'Analyse métier',
    items: ['Analyse des besoins', 'Conception de solution', 'Qualité des données', 'Cycle de vie des données', 'Analyse des causes', 'Automatisation de processus', 'Avant-vente', 'Documentation'],
  },
  {
    icon: 'code',
    title: 'Développement et automatisation',
    items: ['Java', 'C++', 'C#', 'Python', 'TypeScript, React, Angular', 'SQL, PL/SQL', 'Bash', 'Excel et VBA', 'Copilot, ChatGPT, Cursor'],
  },
];

export const certifications = [
  { name: 'Professional Scrum Master I · Scrum.org', date: '08/2025' },
  { name: 'Professional Scrum Product Owner I · Scrum.org', date: '08/2025' },
  { name: 'ITIL 4 · PeopleCert', date: '11/2023' },
  { name: 'Project Management Associate IPMA niveau D · VZPM', date: '01/2023' },
  { name: 'Java Oracle Certified Expert · Oracle', date: '08/2015' },
  { name: 'Certified Solution Developer .NET C# · Microsoft', date: '08/2014' },
];

export const sectors = [
  'Finance et données de marché',
  "Mobilité d'entreprise (EMM)",
  'Santé (application patients)',
  'Laboratoire (LIMS)',
];
