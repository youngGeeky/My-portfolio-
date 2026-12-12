export type ProjectCategory = 'all' | 'backend' | 'ai' | 'geospatial';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  lead?: string;
  highlights: string[];
  stack: string[];
  accessType: 'public-github' | 'private-request' | 'strategy';
  accessLabel: string;
  githubUrl?: string;
  image: string;
  imageAlt: string;
  aspectClass: string;
  featured?: boolean;
  architectureSummary: string;
}

export interface LeadershipItem {
  id: string;
  index: string;
  organization: string;
  role: string;
  period: string;
  highlights: string[];
}

export interface SkillGroup {
  id: string;
  category: string;
  items: {
    name: string;
    relatedCategory: ProjectCategory;
  }[];
}

export const PROFILE = {
  name: 'Tomiwa',
  email: 'omotomiwar@gmail.com',
  githubUrl: 'https://github.com/youngGeeky',
  headline: 'Building backend systems and applied AI, shipped end to end.',
  subheadline:
    'Computer science student at Lagos State University (LASU) focused on production APIs, geospatial intelligence, and concurrent LLM architectures.',
  heroImage: '/src/assets/images/hero_architecture_studio_1797106653854.jpg',
  heroImageAlt:
    'Minimalist engineering desk in natural window light with a laptop displaying geospatial vector layers and terminal code alongside an open engineering notebook',
};

export const KEY_METRICS = [
  {
    value: '04',
    label: 'Production Systems Shipped',
    context: 'Mobile, web, geospatial, and quantitative engines',
  },
  {
    value: '54',
    label: 'African Countries Mapped',
    context: 'Expanded PUCMT rural mini-grid scoring continent-wide',
  },
  {
    value: '2×',
    label: 'Concurrent LLM Streams',
    context: 'Parallel teaching and silent signal extraction in APPE',
  },
  {
    value: '3+ yrs',
    label: 'Technical Team Leadership',
    context: 'GDG on Campus LASU and TINC Robotics & Innovation',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sportsavvy',
    index: '01',
    title: 'Sportsavvy',
    subtitle: 'Football prediction and reputation platform · Founder and lead developer',
    category: 'backend',
    categoryLabel: 'Backend & Mobile',
    lead: 'Users make football predictions that build a permanent, verifiable track record.',
    highlights: [
      'Built solo: Flutter mobile app, web app, and a Python/FastAPI backend on an Ubuntu VPS.',
      'Paystack subscription billing with three tiers, plus an affiliate system with referral links, percentage commissions, a 30-day payout hold and an admin dashboard.',
      'HTTPS universal deep linking between web and mobile.',
    ],
    stack: ['FastAPI', 'Flutter', 'Paystack', 'VPS deployment'],
    accessType: 'private-request',
    accessLabel: 'Code is private. Access available on request.',
    image: '/src/assets/images/project_sportsavvy_showcase_1797106654333.jpg',
    imageAlt:
      'Sportsavvy football prediction platform shown across a minimalist laptop and smartphone on dark architectural slate',
    aspectClass: 'aspect-[16/9]',
    featured: true,
    architectureSummary:
      'End-to-end solo product architecture combining a cross-platform Flutter client, responsive web companion, and an asynchronous Python/FastAPI backend deployed on Ubuntu. Integrates Paystack webhook-verified three-tier billing, referral commission ledgers with 30-day escrow holds, and verified HTTPS universal links.',
  },
  {
    id: 'pucmt',
    index: '02',
    title: 'PUCMT: Productive Use Cluster Mapping Tool',
    subtitle: 'Geospatial platform for mini-grid solar investment · Solo developer',
    category: 'geospatial',
    categoryLabel: 'Geospatial',
    lead: 'I found a problem I thought needed solving, built the software for it, and pitched it to industry. Another team won the contract first, and the platform stands as the work.',
    highlights: [
      'Identifies and scores rural communities for mini-grid investment; expanded from Nigeria to all 54 African countries.',
      'Integrates NASA Black Marble nighttime-light satellite data (VNP46A4).',
    ],
    stack: ['FastAPI', 'PostgreSQL / PostGIS', 'Redis', 'GeoPandas', 'Rasterio', 'React / Leaflet'],
    accessType: 'public-github',
    accessLabel: 'View code on GitHub',
    githubUrl: 'https://github.com/youngGeeky/product-use-cluster-mapping-tool-minigrid',
    image: '/assets/aistudio/nightlight_spain_pucmt.jpg',
    imageAlt:
      'NASA Black Marble VNP46A4 nighttime-light satellite raster tile showing electrification clusters across North Africa and the Iberian Peninsula',
    aspectClass: 'aspect-[4/3]',
    architectureSummary:
      'Spatial scoring pipeline ingesting NASA Black Marble VNP46A4 annual nighttime-light rasters via Rasterio and GeoPandas, indexed in PostgreSQL/PostGIS with Redis spatial query caching and served to an interactive React/Leaflet investment exploration interface.',
  },
  {
    id: 'appe',
    index: '03',
    title: 'APPE: adaptive AI tutoring backend',
    subtitle: 'Built for Nigerian students · Solo developer · Wema Bank Hackaholics 7.0 entrant',
    category: 'ai',
    categoryLabel: 'Applied AI',
    highlights: [
      'Each student message triggers two concurrent LLM calls: one teaches, the other silently extracts learning signals.',
      'A Bayesian profile updater and a signal taxonomy map conversational cues to four learning styles.',
    ],
    stack: ['FastAPI', 'PostgreSQL', 'Redis', 'LLM integration', 'Bayesian updating'],
    accessType: 'public-github',
    accessLabel: 'View code on GitHub',
    githubUrl: 'https://github.com/youngGeeky/Active-personal-partical-emotional-APPE-',
    image: '/src/assets/images/project_appe_ai_tutor_1797106656092.jpg',
    imageAlt:
      'Architectural technical illustration of dual parallel computation streams feeding into a Bayesian probability update curve',
    aspectClass: 'aspect-[4/3]',
    architectureSummary:
      'Low-latency FastAPI backend orchestrating concurrent LLM inference per student turn: a primary pedagogical response stream paired with an out-of-band signal extractor that updates a four-dimensional Bayesian learner state persisted across PostgreSQL and Redis.',
  },
  {
    id: 'xauusd-bot',
    index: '04',
    title: 'XAUUSD trading bot',
    subtitle: 'MQL5 Expert Advisor',
    category: 'geospatial',
    categoryLabel: 'Quantitative Systems',
    highlights: [
      'EMA trend filter, Donchian-channel breakouts, ATR-based stops.',
      'Strategy versions validated with Python backtests on exported market data before the MT5 Strategy Tester.',
    ],
    stack: ['MQL5', 'Python backtesting', 'MT5 Strategy Tester'],
    accessType: 'strategy',
    accessLabel: 'Inspect strategy overview',
    image: '/src/assets/images/project_xauusd_quant_1797106656636.jpg',
    imageAlt:
      'Minimalist visualization of candlestick price action and Donchian channel bands etched on dark charcoal glass',
    aspectClass: 'aspect-[4/3]',
    architectureSummary:
      'Systematic gold (XAUUSD) execution advisor written in MQL5. Combines multi-period EMA directional filtering with Donchian-channel breakout entries and volatility-adjusted ATR stop-loss sizing, backed by Python historical validation prior to MetaTrader 5 forward testing.',
  },
];

export const LEADERSHIP: LeadershipItem[] = [
  {
    id: 'gdg-lasu',
    index: '01',
    organization: 'GDG on Campus LASU',
    role: 'Technical team member',
    period: '2026 to present',
    highlights: [
      'Joined the technical team in first year.',
      'Spoke at the GDG Builders Jam (December 2026), teaching participants to build games with Google AI Studio, including a first-person zombie shooter.',
    ],
  },
  {
    id: 'tinc',
    index: '02',
    organization: 'TINC (The Innovation Crew)',
    role: 'Lead developer for three years, team captain in the final year',
    period: 'Secondary school',
    highlights: [
      'Wrote the robot code for FIRST LEGO League Nigeria competitions.',
      'Led development on yearly innovation projects: aloe-vera power generation, a mood-based music recommendation app, and a four-stage water filtration machine.',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    category: 'Languages',
    items: [
      { name: 'Python', relatedCategory: 'backend' },
      { name: 'JavaScript', relatedCategory: 'geospatial' },
      { name: 'Dart', relatedCategory: 'backend' },
      { name: 'SQL', relatedCategory: 'geospatial' },
    ],
  },
  {
    id: 'backend-data',
    category: 'Backend & Data',
    items: [
      { name: 'FastAPI', relatedCategory: 'backend' },
      { name: 'PostgreSQL', relatedCategory: 'geospatial' },
      { name: 'Redis', relatedCategory: 'ai' },
      { name: 'REST APIs', relatedCategory: 'backend' },
    ],
  },
  {
    id: 'ai-spatial',
    category: 'Applied AI & Geospatial',
    items: [
      { name: 'LLM integration', relatedCategory: 'ai' },
      { name: 'AI-assisted development (Claude Code, Google AI Studio)', relatedCategory: 'ai' },
      { name: 'Geospatial data', relatedCategory: 'geospatial' },
    ],
  },
  {
    id: 'infra',
    category: 'Tooling & Infrastructure',
    items: [
      { name: 'Git', relatedCategory: 'all' },
      { name: 'Linux deployment', relatedCategory: 'backend' },
    ],
  },
];
