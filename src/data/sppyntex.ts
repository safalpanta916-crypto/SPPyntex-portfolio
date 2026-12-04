export type PageRoute =
  | '/'
  | '/about'
  | '/services'
  | '/projects'
  | '/founder'
  | '/journal'
  | '/contact';

export const BRAND = {
  name: 'SPPyntex',
  founder: 'Safal Panta',
  established: '2025',
  tagline: 'Technology. Creativity. Security.',
  headline: 'Building Digital Experiences for a Smarter, More Connected World.',
  positioning:
    'Building Digital Experiences. Exploring Intelligent Solutions. Promoting a Safer Digital World.',
  philosophy: 'Build. Break. Learn. Secure. Repeat.',
  supportingStatement: 'Data is power. Stay anonymous.',
  intro:
    'SPPyntex is an independent technology initiative exploring web development, AI automation, and cybersecurity education through practical digital solutions and experimentation.',
  vision:
    'To explore technology, build meaningful digital solutions, and make innovation more accessible.',
  mission:
    'To create practical digital experiences, explore intelligent automation, and promote responsible cybersecurity awareness.',
  founderMessage:
    'SPPyntex started with curiosity — a desire to understand technology, experiment with ideas, and build things that can make a difference. What began as an exploration of technology is developing into a space for digital creation, intelligent solutions, and cybersecurity learning.',
  assets: {
    logo: '/assets/aistudio/sppyntexlogo_cfc41181.jpg',
    founderPhoto: '/assets/aistudio/safal_cef4641f.jpeg',
  },
  links: {
    linkedin: 'https://www.linkedin.com/in/safal-panta-a69958415/',
    github: 'https://github.com/safalpanta916-crypto',
    sppyAi: 'https://sppy.lovable.app/',
    cyberSimulator: 'https://sppyntex.netlify.app/',
    securityLab: 'https://sppyntexsecurity.netlify.app/',
  },
} as const;

export const PAGE_TITLES: Record<PageRoute, string> = {
  '/': 'SPPyntex – Digital Studio, AI Solutions & Cyber Education',
  '/about': 'About SPPyntex – Vision, Mission & Values',
  '/services': 'Services – SPPyntex Digital Studio, AI Solutions & Cyber Education',
  '/projects': 'Projects – SPPyntex Digital Ecosystem',
  '/founder': 'Safal Panta – Founder of SPPyntex',
  '/journal': 'Insights & Journal – SPPyntex',
  '/contact': "Contact – Let's Build Something Together | SPPyntex",
};

export interface CoreValue {
  index: string;
  title: string;
  description: string;
}

export const CORE_VALUES: CoreValue[] = [
  {
    index: '01',
    title: 'Curiosity',
    description:
      'Questioning how systems operate beneath the surface and exploring new technical possibilities with open inquiry.',
  },
  {
    index: '02',
    title: 'Innovation',
    description:
      'Turning thoughtful experiments into usable digital interfaces, intelligent workflows, and educational tools.',
  },
  {
    index: '03',
    title: 'Security',
    description:
      'Building with defensive awareness from the ground up and helping everyday users navigate online risks responsibly.',
  },
  {
    index: '04',
    title: 'Continuous Learning',
    description:
      'Treating every project as a disciplined cycle of building, testing, studying failure modes, and refining craft.',
  },
  {
    index: '05',
    title: 'Practical Creation',
    description:
      'Focusing on clear, dependable software that solves real communication and workflow problems without hype.',
  },
  {
    index: '06',
    title: 'Transparency',
    description:
      'Communicating honestly about project scope, capabilities, limitations, and ongoing learning as an independent initiative.',
  },
];

export interface ServiceDivision {
  id: 'digital-studio' | 'ai-solutions' | 'cyber-education';
  index: string;
  name: string;
  subtitle: string;
  summary: string;
  offerings: string[];
  guardrailNote: string;
}

export const SERVICE_DIVISIONS: ServiceDivision[] = [
  {
    id: 'digital-studio',
    index: '01',
    name: 'SPPyntex Digital Studio',
    subtitle: 'Website and digital experience development',
    summary:
      'Custom web interfaces designed for clarity, responsive performance, and credible brand presence for businesses, founders, and creators in Nepal and internationally. Every project is scoped individually around your requirements.',
    offerings: [
      'Business websites',
      'Landing pages',
      'Personal portfolios',
      'Responsive websites',
      'Website redesigns',
      'UI/UX implementation',
      'Basic website maintenance',
      'Digital presence development',
    ],
    guardrailNote:
      'Project timelines and indicative quotes are discussed transparently after reviewing requirements and scope.',
  },
  {
    id: 'ai-solutions',
    index: '02',
    name: 'SPPyntex AI Solutions',
    subtitle: 'Practical artificial intelligence and automation',
    summary:
      'Focused, grounded AI integrations and workflow prototypes designed to simplify customer enquiries, knowledge retrieval, and everyday content or operations tasks.',
    offerings: [
      'AI-powered website assistants',
      'FAQ chatbot implementation',
      'Basic customer enquiry automation',
      'AI-assisted business workflows',
      'Content workflow automation',
      'Productivity and information-management solutions',
      'Custom AI-powered prototypes',
    ],
    guardrailNote:
      'Focused on practical, tested implementations tailored to real workflows rather than exaggerated enterprise claims.',
  },
  {
    id: 'cyber-education',
    index: '03',
    name: 'SPPyntex Cyber Education',
    subtitle: 'Cybersecurity education and digital awareness',
    summary:
      'Defensive, beginner-friendly security education, interactive demonstrations, and practical awareness resources helping students, individuals, and small organizations protect their digital habits.',
    offerings: [
      'Cybersecurity awareness materials',
      'Phishing awareness education',
      'Password security awareness',
      'Digital privacy education',
      'Beginner cybersecurity learning resources',
      'Defensive security demonstrations',
      'Educational workshops and presentations',
    ],
    guardrailNote:
      'Strictly educational and defensive. These resources and demonstrations do not replace formal penetration testing or certified security audits.',
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const DEVELOPMENT_PROCESS: ProcessStep[] = [
  {
    step: '01',
    title: 'Understanding the Requirements',
    description:
      'Clarifying goals, target audience, essential features, and technical constraints through direct conversation.',
  },
  {
    step: '02',
    title: 'Planning and Design',
    description:
      'Structuring page hierarchy, visual language, responsive layout grids, and clear user pathways before writing code.',
  },
  {
    step: '03',
    title: 'Development',
    description:
      'Building clean, accessible, component-driven interfaces and practical integrations with modern web standards.',
  },
  {
    step: '04',
    title: 'Testing and Refinement',
    description:
      'Checking mobile and desktop layouts, interaction polish, performance, and content accuracy across devices.',
  },
  {
    step: '05',
    title: 'Delivery',
    description:
      'Handing over the finished work clearly, along with guidance on maintenance and agreed client ownership terms.',
  },
];

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  classification: string;
  category: string;
  url: string;
  image: string;
  imageAlt: string;
  description: string;
  highlights: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sppy-ai',
    index: '01',
    title: 'SPPY AI',
    classification: 'Independent Project',
    category: 'Artificial Intelligence · Multi-Domain Platform',
    url: BRAND.links.sppyAi,
    image: '/src/assets/images/project_sppy_ai_1796399182917.jpg',
    imageAlt:
      'Architectural dark obsidian display panel representing the SPPY AI multi-domain intelligent workspace',
    description:
      'SPPY is a unified AI platform exploring multiple intelligent experiences, including general assistance, development, cybersecurity, study, writing, creativity, and research.',
    highlights: [
      'Unified multi-mode assistance interface',
      'Dedicated contexts for development, study, writing, and research',
      'Exploratory cybersecurity learning support',
    ],
  },
  {
    id: 'cyber-attack-simulator',
    index: '02',
    title: 'SPPyntex Cyber Attack Simulator',
    classification: 'Independent Experiment',
    category: 'Cybersecurity Education · Controlled Simulation',
    url: BRAND.links.cyberSimulator,
    image: '/src/assets/images/project_cyber_simulator_1796399183210.jpg',
    imageAlt:
      'Interconnected titanium network nodes and glass optical prisms representing controlled cybersecurity simulation',
    description:
      'An educational cybersecurity simulation project exploring security concepts through controlled demonstrations.',
    highlights: [
      'Controlled, non-destructive educational environment',
      'Visualizes common security concepts for learners',
      'Built strictly for defensive understanding and awareness',
    ],
  },
  {
    id: 'security-laboratory',
    index: '03',
    title: 'SPPyntex Security Laboratory',
    classification: 'Independent Project',
    category: 'Defensive Security · Password & Cryptography Lab',
    url: BRAND.links.securityLab,
    image: '/src/assets/images/project_security_lab_1796399183528.jpg',
    imageAlt:
      'Precision milled anodized aluminum cylinder and etched glass lattices representing cryptographic security education',
    description:
      'A cybersecurity learning environment exploring password security concepts, password analysis, hashing, salting, and defensive security principles.',
    highlights: [
      'Interactive password strength and entropy exploration',
      'Practical demonstrations of hashing and cryptographic salting',
      'Foundational defensive security principles for beginners',
    ],
  },
];

export interface PlannedProject {
  index: string;
  title: string;
  status: string;
  scope: string;
  description: string;
}

export const PLANNED_PROJECTS: PlannedProject[] = [
  {
    index: '04',
    title: 'Small-Business Phishing & Digital Hygiene Toolkit',
    status: 'Planned Work · Coming Soon',
    scope: 'Cyber Education · Open Awareness Resource',
    description:
      'A structured visual guide and interactive checklist designed to help local teams and students recognize social engineering patterns and adopt safer account practices.',
  },
  {
    index: '05',
    title: 'Lightweight AI Enquiry & Knowledge Assistant Templates',
    status: 'Planned Work · Coming Soon',
    scope: 'AI Solutions · Workflow Prototype',
    description:
      'Modular, transparent starter workflows for independent businesses seeking structured FAQ handling without complex enterprise overhead.',
  },
];

export const FOUNDER_INTERESTS = [
  'Cybersecurity',
  'Networking',
  'Web Development',
  'Software Engineering',
  'Artificial Intelligence',
  'Digital Innovation',
] as const;

export const TARGET_CLIENTS = [
  'Small businesses',
  'Entrepreneurs',
  'Creators',
  'Students and educational organizations',
  'Individuals',
  'International clients',
] as const;

export interface JournalArticle {
  id: string;
  topic: string;
  label: string;
  title: string;
  excerpt: string;
  readTime: string;
  body: string[];
}

export const JOURNAL_TOPICS = [
  'All Topics',
  'Cybersecurity Awareness',
  'AI & Automation',
  'Web Development',
  'Digital Privacy',
  'Practical Experiments',
] as const;

export const SAMPLE_JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'password-salting-basics',
    topic: 'Cybersecurity Awareness',
    label: 'Sample Concept Draft · Unpublished Preview',
    title: 'Why Hashing Alone Is Not Enough: Understanding Salting in Defensive Design',
    excerpt:
      'A beginner-friendly walkthrough of how plain hashes expose predictable patterns, and why adding unique per-user salts protects stored credentials.',
    readTime: '4 min read',
    body: [
      'Note: This is an unpublished sample editorial draft prepared to demonstrate the SPPyntex Journal format.',
      'Many newcomers to software development learn early that passwords should never be stored in plain text. Converting a password with a cryptographic hash function is an essential first step—yet identical passwords still produce identical digests.',
      'Without a unique random salt added to each credential before hashing, attackers using precomputed lookup tables can test millions of common passwords simultaneously across an entire leaked database.',
      'In the SPPyntex Security Laboratory, learners can observe side-by-side how salting changes the resulting digest even when two accounts share the same input, reinforcing why modern adaptive functions like Argon2id or bcrypt are foundational to defensive web engineering.',
    ],
  },
  {
    id: 'practical-ai-for-small-teams',
    topic: 'AI & Automation',
    label: 'Sample Concept Draft · Unpublished Preview',
    title: 'Designing Bounded AI Assistants for Small Organizations Without the Hype',
    excerpt:
      'Where lightweight FAQ and enquiry assistants genuinely save time—and where clear human handoffs remain indispensable.',
    readTime: '5 min read',
    body: [
      'Note: This is an unpublished sample editorial draft prepared to demonstrate the SPPyntex Journal format.',
      'Small businesses and independent creators often feel pressured to adopt complex AI platforms they neither need nor have time to maintain. In practice, the highest-value automation starts with repetitive, structured questions.',
      'A well-scoped assistant answers clear informational queries from a curated knowledge base, collects structured project details, and knows when to pause and route the conversation directly to a person.',
      'Transparency matters: users should always know when they are interacting with an automated helper, and sensitive business decisions should stay firmly under human review.',
    ],
  },
  {
    id: 'editorial-web-craft',
    topic: 'Web Development',
    label: 'Sample Concept Draft · Unpublished Preview',
    title: 'Clarity Over Clutter: Structuring Fast, Credible Websites for Independent Brands',
    excerpt:
      'Why typographic hierarchy, honest positioning, and purposeful motion earn more trust than inflated claims or crowded templates.',
    readTime: '4 min read',
    body: [
      'Note: This is an unpublished sample editorial draft prepared to demonstrate the SPPyntex Journal format.',
      'Visitors decide within seconds whether a digital brand feels intentional. Overloaded animations, generic stock slogans, and unverified metrics create noise rather than credibility.',
      'At SPPyntex Digital Studio, interface engineering begins with reading order: concise headlines, balanced spacing, high-contrast typography, and straightforward navigation that works reliably on both desktop and mobile viewports.',
      'Purposeful motion should clarify state transitions and spatial relationships—never delay access to the information a prospective client came to read.',
    ],
  },
  {
    id: 'everyday-digital-privacy',
    topic: 'Digital Privacy',
    label: 'Sample Concept Draft · Unpublished Preview',
    title: 'Data Is Power: Everyday Habits for Reducing Your Unnecessary Digital Footprint',
    excerpt:
      'Practical steps individuals and students can take today—from password hygiene and multi-factor authentication to mindful permission reviews.',
    readTime: '3 min read',
    body: [
      'Note: This is an unpublished sample editorial draft prepared to demonstrate the SPPyntex Journal format.',
      'Digital privacy does not require disappearing from the internet. Most meaningful improvements come from consistent fundamentals: unique passwords stored in a reputable manager, phishing-resistant multi-factor authentication where available, and regular audits of third-party app permissions.',
      'By treating personal data as something worth deliberate stewardship, students and independent professionals reduce exposure to everyday account takeovers and social engineering.',
    ],
  },
  {
    id: 'building-controlled-simulations',
    topic: 'Practical Experiments',
    label: 'Sample Concept Draft · Unpublished Preview',
    title: 'Notes From Building Educational Security Simulations in the Browser',
    excerpt:
      'Lessons from designing the SPPyntex Cyber Attack Simulator as a safe, conceptual sandbox for learning defensive awareness.',
    readTime: '5 min read',
    body: [
      'Note: This is an unpublished sample editorial draft prepared to demonstrate the SPPyntex Journal format.',
      'One of the challenges in beginner cybersecurity education is bridging abstract theory and concrete understanding without introducing real-world risk.',
      'When building controlled browser-based simulations, every demonstration must remain self-contained, deterministic, and clearly framed around defensive recognition—helping learners see what happens conceptually so they know how to prevent it.',
    ],
  },
];
