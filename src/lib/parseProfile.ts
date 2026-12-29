import rawProfileMd from '../../profile.md?raw';

export interface ContactInfo {
  name: string;
  linkedin: string;
  github: string;
  location: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  dates: string;
  focusAreas: string[];
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  school: string;
  dates: string;
}

export interface AwardItem {
  title: string;
  detail: string;
}

export interface CareerProject {
  name: string;
  outcome?: string;
  description: string;
}

export interface MediaSlide {
  src: string;
  alt: string;
  caption?: string;
  objectPosition?: 'top' | 'center';
  type?: 'image' | 'video';
  poster?: string;
}

export interface CareerCompany {
  id: string;
  company: string;
  product?: string;
  role: string;
  location: string;
  dates: string;
  whatItIs: string;
  whatIDid: string[];
  logos?: { src: string; alt: string }[];
  slides?: MediaSlide[];
  stack: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  liveUrl?: string;
  repoUrl?: string;
  repoLabel?: string;
  status: string;
  oneLiner: string;
  slides?: MediaSlide[];
  techStack: { label?: string; detail: string }[];
  highlights: string[];
  headlineMetric?: string;
  tags: string[];
}

export interface ProfileData {
  contact: ContactInfo;
  summary: string;
  skills: SkillGroup[];
  experience: ExperienceItem[];
  careerCompanies: CareerCompany[];
  earlierRoles: {
    company: string;
    role: string;
    location: string;
    dates: string;
    summary: string;
  }[];
  education: EducationItem[];
  awards: AwardItem[];
  projects: ProjectItem[];
}

function splitSections(md: string): Record<string, string> {
  const sections: Record<string, string> = {};
  const parts = md.split(/^## /m);
  for (let i = 1; i < parts.length; i++) {
    const newlineIdx = parts[i].indexOf('\n');
    if (newlineIdx === -1) continue;
    const title = parts[i].slice(0, newlineIdx).trim();
    const body = parts[i]
      .slice(newlineIdx + 1)
      .replace(/\n---\s*$/g, '')
      .trim();
    sections[title] = body;
  }
  return sections;
}

function parseBulletKV(block: string): Record<string, string> {
  const result: Record<string, string> = {};
  for (const line of block.split('\n')) {
    const match = line.match(/^-\s+\*\*([^*]+?):\*\*\s*(.+)$/);
    if (match) {
      result[match[1].trim()] = match[2].trim();
    }
  }
  return result;
}

function parseExperience(body: string): ExperienceItem[] {
  const items: ExperienceItem[] = [];
  const entries = body.split(/^### /m).filter((s) => s.trim().length > 0);
  for (const entry of entries) {
    const lines = entry.split('\n');
    const heading = lines[0].trim();
    const [role, company] = heading.split(/\s+[|—]\s+/);
    const meta = parseBulletKV(entry);

    const highlightsIdx = entry.indexOf('**Highlights:**');
    const highlights: string[] = [];
    if (highlightsIdx !== -1) {
      const hBlock = entry.slice(highlightsIdx + '**Highlights:**'.length);
      for (const line of hBlock.split('\n')) {
        const trimmed = line.trim();
        if (trimmed.startsWith('- ')) {
          highlights.push(trimmed.slice(2).trim());
        }
      }
    }

    items.push({
      role: (role || heading).trim(),
      company: (company || '').trim(),
      location: meta['Location'] || '',
      dates: meta['Dates'] || '',
      focusAreas: (meta['Focus Areas'] || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      highlights,
    });
  }
  return items;
}

function getProjectMeta(name: string): {
  headlineMetric?: string;
  tags: string[];
  slides?: MediaSlide[];
} {
  const lower = name.toLowerCase();
  if (lower.includes('rigforge')) {
    return {
      headlineMetric: '10K+ daily visitors',
      tags: ['React 19', 'TypeScript', 'Express 5', 'Spine 4.2', 'SAM 3.1', 'Multi-Agent'],
      slides: [
        {
          src: 'images/rigforge-remix.gif',
          alt: 'RigForge AI texture remixing a Spine2D knight across multiple art styles',
          caption: 'AI texture remixing across 5 art styles on one rigged skeleton',
          objectPosition: 'center',
        },
        {
          src: 'images/rigforge-autorig.jpg',
          alt: 'RigForge single-image auto-rigging pipeline steps',
          caption: 'SAM 3.1 segmentation & Muse Image part-redraw pipeline',
          objectPosition: 'center',
        },
        {
          src: 'images/rigforge-autorig-rig.gif',
          alt: 'RigForge automated Spine2D skeleton rigging and animation result',
          caption: 'Auto-rigged 2D character animated via Muse Spark agent loop',
          objectPosition: 'center',
        },
      ],
    };
  }
  if (lower.includes('duri')) {
    return {
      headlineMetric: 'Web PWA · iOS · Android',
      tags: ['React 19', 'Hono', 'Cloudflare Workers', 'Supabase', 'Capacitor', 'IndexedDB'],
      slides: [
        {
          src: 'images/duri-hero.jpg',
          alt: 'Duri: Text in your language. They read it in theirs. Auto-translation that gets slang and culture.',
          caption: 'Text in your language, read in theirs. Auto-translation that gets slang & culture.',
          objectPosition: 'center',
        },
        {
          src: 'images/duri-appstore-showcase.jpg',
          alt: 'Duri App Store screens showing Auto-Translate Chat and Slang & Cultural Nuance decoding',
          caption: 'Auto-Translate Chat & Slang/Cultural Nuance decoding (App Store preview)',
          objectPosition: 'center',
        },
        {
          src: 'images/duri-side-by-side.jpg',
          alt: 'Duri side-by-side mobile chat showing Maya texting in English and Mateo texting in Spanish with real-time bidirectional translation',
          caption: 'Real-time bidirectional mobile chat: English on one phone, Spanish on the other',
          objectPosition: 'center',
        },
        {
          src: 'images/duri.jpg',
          alt: 'Duri multilingual chat app for bilingual families, friends, and international conversations',
          caption: 'Cross-platform iOS, Android & Web PWA with local-first sync',
          objectPosition: 'center',
        },
      ],
    };
  }
  if (lower.includes('courtregulars')) {
    return {
      headlineMetric: '4-app monorepo',
      tags: ['Turborepo', 'React', 'Next.js', 'Hono', 'Stripe Connect', 'AI Vision', 'MCP'],
      slides: [
        {
          src: 'images/courtregulars.jpg',
          alt: 'CourtRegulars racket-sports club software web application',
          caption: 'Club scheduling, open-play matching & member portal',
          objectPosition: 'top',
        },
      ],
    };
  }
  if (lower.includes('kettlebell')) {
    return {
      headlineMetric: 'Fire TV + WebRTC CV',
      tags: ['PixiJS v8', 'MediaPipe', 'WebRTC', 'Spine 4.2', 'Capacitor', 'React 19'],
      slides: [
        {
          src: 'images/kettlebell-tv-demo.mp4',
          poster: 'images/kettlebell-tv-demo-poster.jpg',
          type: 'video',
          alt: 'Kettlebell Knight running live on an Amazon Fire TV smart TV',
          caption: 'Live Smart TV Demo: running natively on Fire TV (click to watch full-screen)',
          objectPosition: 'center',
        },
        {
          src: 'images/kettlebell-dragons-breath.gif',
          alt: 'Kettlebell Knight animated Dragon Breath combat triggered by live kettlebell reps',
          caption: "Dragon's Breath: animated combat driven by MediaPipe + WebRTC reps",
          objectPosition: 'center',
        },
        {
          src: 'images/kettlebell-reps-attack.gif',
          alt: 'Kettlebell Knight live rep combo building into Dragon Breath special attack',
          caption: 'Rep-to-Attack Loop: live kettlebell swings charging special abilities',
          objectPosition: 'center',
        },
        {
          src: 'images/kettlebell-kraken-maelstrom.gif',
          alt: 'Kettlebell Knight Kraken Maelstrom animated spell VFX',
          caption: "Kraken's Maelstrom: custom 32-bit PixiJS v8 spell & boss VFX",
          objectPosition: 'center',
        },
        {
          src: 'images/kettlebell-heavens-smite.gif',
          alt: 'Kettlebell Knight Heaven Smite animated attack VFX',
          caption: "Heaven's Smite: remastered PixiJS v8 + Spine 4.2 combat effects",
          objectPosition: 'center',
        },
        {
          src: 'images/kettlebell-hub.jpg',
          alt: 'Kettlebell Knight Citadel Hub 4-node RPG town',
          caption: 'Citadel Hub: Guild Gate, Ember Forge, Alchemist & Sanctuary',
          objectPosition: 'center',
        },
        {
          src: 'images/kettlebell-forge.jpg',
          alt: 'Kettlebell Knight Ember Forge live Spine2D equipment swapping',
          caption: 'Ember Forge: live Spine2D equipment & weapon aura swapping',
          objectPosition: 'center',
        },
      ],
    };
  }
  return {
    headlineMetric: '$400K+ revenue · WSJ featured',
    tags: ['React Native', 'Expo', 'TypeScript', '100K+ followers', '$30K+ MRR'],
  };
}

function parseProjects(body: string): ProjectItem[] {
  const projects: ProjectItem[] = [];
  const entries = body.split(/^### /m).filter((s) => s.trim().length > 0);

  for (const entry of entries) {
    const lines = entry.split('\n');
    const name = lines[0].trim();
    const meta = parseBulletKV(entry);

    const linksRaw = meta['Links'] || '';
    const linkParts = linksRaw.split('|').map((p) => p.trim());
    let liveUrl: string | undefined;
    let repoUrl: string | undefined;
    let repoLabel: string | undefined;

    for (const part of linkParts) {
      const urlMatch = part.match(/https?:\/\/[^\s)]+/);
      if (part.toLowerCase().includes('github.com')) {
        repoUrl = urlMatch?.[0];
        repoLabel = 'GitHub';
      } else if (part.toLowerCase().startsWith('repo:')) {
        repoLabel = part.replace(/^Repo:\s*/i, '').replace(/`/g, '').trim();
      } else if (urlMatch) {
        liveUrl = urlMatch[0];
      }
    }

    const techStack: { label?: string; detail: string }[] = [];
    if (meta['Tech Stack'] && meta['Tech Stack'].length > 0) {
      techStack.push({ detail: meta['Tech Stack'].replace(/`/g, '') });
    } else {
      const techIdx = entry.indexOf('- **Tech Stack:**');
      const highIdx = entry.indexOf('- **Key Highlights');
      if (techIdx !== -1) {
        const slice = entry.slice(
          techIdx + '- **Tech Stack:**'.length,
          highIdx !== -1 ? highIdx : undefined
        );
        for (const line of slice.split('\n')) {
          const m = line.match(/^\s+-\s+\*\*([^*]+?):\*\*\s*(.+)$/);
          if (m) {
            techStack.push({ label: m[1].trim(), detail: m[2].replace(/`/g, '').trim() });
          }
        }
      }
    }

    const highlights: string[] = [];
    const highIdx = entry.indexOf('- **Key Highlights');
    if (highIdx !== -1) {
      const slice = entry.slice(highIdx);
      for (const line of slice.split('\n').slice(1)) {
        const m = line.match(/^\s+-\s+(.+)$/);
        if (m) highlights.push(m[1].trim());
      }
    }

    const extra = getProjectMeta(name);
    projects.push({
      id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      name,
      liveUrl,
      repoUrl,
      repoLabel,
      status: meta['Status / Dates'] || '',
      oneLiner: meta['One-Liner'] || '',
      techStack,
      highlights,
      ...extra,
    });
  }

  return projects;
}

// High-level company overviews (minor details stay in profile.md / Printable Resume)
const CAREER_COMPANIES: CareerCompany[] = [
  {
    id: 'intuit',
    company: 'Intuit',
    product: 'QuickBooks',
    role: 'Senior Software Engineer',
    location: 'Mountain View, CA',
    dates: '2021 – 2025',
    whatItIs:
      'Flagship accounting, expense management, and tax platform used by millions of small businesses daily.',
    whatIDid: [
      'Led the multi-year modernization of **two separate QuickBooks product lines** (Sales Tax and Expenses & Pay Bills), migrating legacy DojoJS platforms to modern React and TypeScript across US, CA, and UK markets.',
      'Architected shared frontend foundations, AI-powered expense management experiences, and cross-team performance migrations (**80% p99 load-time reduction, 12s to 2s**) across both organizations.',
      'Drove org-wide engineering standards by leading Playwright testing modernization across **50+ micro-frontends**, mentoring **20+ engineers**, and owning release stability across **20+ launches**.',
    ],
    logos: [
      { src: 'images/logos/intuit.png', alt: 'Intuit logo' },
      { src: 'images/logos/quickbooks.png', alt: 'QuickBooks logo' },
    ],
    slides: [
      {
        src: 'images/qb-sales-tax-overview.jpg',
        alt: 'Modern QuickBooks Online Sales Tax Overview with KPI cards for Sales Tax Due, Unpaid Returns, Accruing, and Economic Nexus',
        caption: 'QuickBooks Tax Center: Modern Sales Tax Overview & Economic Nexus',
        objectPosition: 'top',
      },
      {
        src: 'images/qb-expenses.jpg',
        alt: 'QuickBooks Online Expenses & Pay Bills overview with Bills Funnel and Spend Over Time chart',
        caption: 'Expenses & Pay Bills: Overview, Bills Funnel & Spend Over Time',
        objectPosition: 'top',
      },
      {
        src: 'images/qb-sales-tax-returns.jpg',
        alt: 'QuickBooks Online Sales Tax Returns table with overdue, due, and open period breakdown across agencies',
        caption: 'QuickBooks Tax Center: Multi-agency returns & regional filings',
        objectPosition: 'top',
      },
      {
        src: 'images/qb-bills.jpg',
        alt: 'QuickBooks Online Bills management with For review, Unpaid, Paid, and Recurring tabs and payment scheduling',
        caption: 'Expenses & Pay Bills: Bill management, AI intake & scheduled payments',
        objectPosition: 'top',
      },
      {
        src: 'images/qb-vendors.jpg',
        alt: 'QuickBooks Online Vendors directory with Open Bills, Overdue, and Paid summary bar',
        caption: 'Expenses & Pay Bills: Vendors directory, open balances & 1099 tracking',
        objectPosition: 'top',
      },
      {
        src: 'images/qb-expense-transactions.jpg',
        alt: 'QuickBooks Online Expense transactions table with category assignment and filters',
        caption: 'Expenses & Pay Bills: Expense transactions ledger & categorization',
        objectPosition: 'top',
      },
    ],
    stack: ['React', 'TypeScript', 'GraphQL', 'Playwright', 'Storybook', 'Webpack', 'Jenkins', 'Splunk', 'Amplitude'],
  },
  {
    id: 'aeo',
    company: 'American Eagle Outfitters',
    product: 'AE.com & Aerie',
    role: 'UI Engineer Lead',
    location: 'San Francisco, CA',
    dates: '2018 – 2020',
    whatItIs:
      'Global multi-brand e-commerce storefront for American Eagle and Aerie visited by millions of shoppers.',
    whatIDid: [
      'Led teams of **3-5 UI engineers** shipping the Path to Product, Category Pages, Product Pages, and Favorites across U.S. and international launches.',
      'Delivered Buy Online, Pick Up in Store (BOPIS / Curbside) during peak COVID store closures, serving **70,000+ orders** and helping protect core retail revenue.',
      'Built post-order self-service flows (**cutting call center volume by 65%**) and structured SEO architecture (**$1.8M forecasted impact**).',
    ],
    logos: [{ src: 'images/logos/ae.png', alt: 'American Eagle Outfitters logo' }],
    slides: [
      {
        src: 'images/ae-pdp.jpg',
        alt: 'AE.com Product Detail Page with color swatches, size selector, Add to Bag, and Free Store Pickup (BOPIS)',
        caption: 'AE.com Product Page: swatches, sizing & Free Store Pickup (BOPIS)',
        objectPosition: 'top',
      },
      {
        src: 'images/ae-category.jpg',
        alt: 'AE.com Category Page showing Path to Product filter sidebar, 3-column grid, Favorites, and Quick Shop',
        caption: 'AE.com Category Page: Path to Product, filters, Quick Shop & Favorites',
        objectPosition: 'top',
      },
      {
        src: 'images/aerie-pdp.jpg',
        alt: 'Aerie Product Detail Page with product gallery, swatches, sizing, and Free Store Pickup',
        caption: 'Aerie Product Page: shared multi-brand e-commerce architecture & BOPIS',
        objectPosition: 'top',
      },
      {
        src: 'images/aerie-category.jpg',
        alt: 'Aerie Category Page showing product grid, filters, Favorites, and Quick Shop',
        caption: 'Aerie Category Page: discovery, filters & customer favorites',
        objectPosition: 'top',
      },
    ],
    stack: ['Ember.js', 'JavaScript', 'HTML5 / CSS', 'Sass', 'Structured Data / SEO', 'Analytics'],
  },
  {
    id: 'advisory',
    company: 'Independent Builder & Startup Work',
    product: 'AfterHour, Prune & WallStreetDragons',
    role: 'Founder & Engineer',
    location: 'Bay Area, CA',
    dates: '2025 – Present',
    whatItIs:
      'Hands-on product engineering for venture-backed startups alongside my own consumer and AI ventures.',
    whatIDid: [
      'Angel-invested in and built core web applications and launch experiences for **AfterHour** (Founders Fund-backed) and **Prune** (YC-backed).',
      'Built and scaled **WallStreetDragons LLC** to **100K+ followers, $30K+ MRR, and $400K+ revenue** (featured in [*The Wall Street Journal*](https://www.wsj.com/finance/stocks/welcome-to-the-world-of-24-hour-stock-trading-5c863f0b)).',
      'Architected and shipped multiple 0-to-1 full-stack & AI products showcased below.',
    ],
    logos: [
      { src: 'images/logos/afterhour.png', alt: 'AfterHour logo' },
      { src: 'images/logos/prune.png', alt: 'Prune logo' },
    ],
    slides: [
      {
        src: 'images/afterhour.jpg',
        alt: 'AfterHour social investing web application',
        caption: 'AfterHour (Founders Fund-backed): core web experiences & product launches',
        objectPosition: 'top',
      },
      {
        src: 'images/prune.jpg',
        alt: 'Prune AI agent internal tools launch page (prune.com)',
        caption: 'Prune (YC-backed): launch landing page & waitlist experience',
        objectPosition: 'center',
      },
    ],
    stack: ['React 19', 'Next.js', 'TypeScript', 'Hono', 'Cloudflare Workers', 'Supabase', 'Stripe'],
  },
  {
    id: 'technicate',
    company: 'Technicate Solutions',
    product: 'BlueDAG & Client Projects',
    role: 'Software Developer',
    location: 'Rancho Cordova, CA',
    dates: '2017 – 2018',
    whatItIs:
      'BlueDAG is an enterprise ADA accessibility compliance and field-inspection platform for municipalities and agencies, built alongside custom client web and mobile contract projects.',
    whatIDid: [
      'Redesigned **BlueDAG’s** enterprise mobile inspection app in Xamarin Android, boosting overall app performance by **up to 40%**.',
      'Optimized a back-end OCR pipeline by simplifying its hypothesis tree, cutting document processing load time by **90%**.',
      'Built full-stack client web applications, RESTful document-upload APIs, and SQL databases across agile contract engagements.',
    ],
    logos: [
      { src: 'images/logos/bluedag.png', alt: 'BlueDAG logo' },
      { src: 'images/logos/technicate.png', alt: 'Technicate Solutions logo' },
    ],
    slides: [
      {
        src: 'images/bluedag-ui.jpg',
        alt: 'BlueDAG ADA accessibility compliance software dashboard and field inspection UI',
        caption: 'BlueDAG: enterprise compliance dashboards, GIS views & field inspection app',
        objectPosition: 'top',
      },
      {
        src: 'images/bluedag-hero.jpg',
        alt: 'BlueDAG accessibility management platform overview (bluedag.com)',
        caption: 'BlueDAG: accessibility compliance platform used by municipalities',
        objectPosition: 'top',
      },
      {
        src: 'images/technicate.jpg',
        alt: 'Technicate Solutions software consulting homepage (technicate.com)',
        caption: 'Technicate Solutions: custom web, mobile & client contract engineering',
        objectPosition: 'top',
      },
    ],
    stack: ['React', 'AngularJS', 'Xamarin Android', 'PHP / CodeIgniter', 'MySQL', 'SQL', 'WordPress'],
  },
];

const EARLIER_ROLES = [
  {
    company: 'University of California, Davis',
    role: 'Web Development Intern',
    location: 'Davis, CA',
    dates: '2016 – 2017',
    summary:
      'Built initial web prototype in PHP/HTML/CSS/JavaScript and implemented the PostgreSQL schema alongside non-technical leads.',
  },
];

export function loadProfile(): ProfileData {
  const sections = splitSections(rawProfileMd);

  const contactKV = parseBulletKV(sections['Contact & Links'] || '');
  const contact: ContactInfo = {
    name: contactKV['Name'] || 'Long Hoang',
    linkedin: contactKV['LinkedIn'] || '',
    github: contactKV['GitHub'] || '',
    location: contactKV['Location'] || '',
  };

  const summary = (sections['Summary'] || '').trim();

  const skills: SkillGroup[] = [];
  const skillsKV = parseBulletKV(sections['Skills'] || '');
  for (const [category, listStr] of Object.entries(skillsKV)) {
    skills.push({
      category,
      items: listStr
        .split(',')
        .map((s) => s.replace(/`/g, '').trim())
        .filter(Boolean),
    });
  }

  const experience = parseExperience(sections['Professional Experience'] || '');

  const education: EducationItem[] = [];
  for (const line of (sections['Education'] || '').split('\n')) {
    const m = line.match(/^-\s+\*\*([^*]+)\*\*\s+[|—]\s+(.+?)\s+\(([^)]+)\)$/);
    if (m) {
      education.push({ degree: m[1].trim(), school: m[2].trim(), dates: m[3].trim() });
    }
  }

  const awards: AwardItem[] = [];
  for (const line of (sections['Awards & Press'] || '').split('\n')) {
    const m = line.match(/^-\s+\*\*([^*]+)\*\*\s+[|—]\s+(.+)$/);
    if (m) {
      awards.push({ title: m[1].replace(/\*/g, '').trim(), detail: m[2].trim() });
    }
  }

  const projects = parseProjects(sections['Personal Projects & Ventures'] || '');

  return {
    contact,
    summary,
    skills,
    experience,
    careerCompanies: CAREER_COMPANIES,
    earlierRoles: EARLIER_ROLES,
    education,
    awards,
    projects,
  };
}
