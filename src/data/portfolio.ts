export type ProjectCategory =
  | 'All'
  | 'AI / Clinical Intelligence'
  | 'AI / Health Safety';

export interface ProjectCaseStudy {
  overview: string;
  challenge: string;
  goals: string[];
  research: string;
  creativeProcess: string;
  designDecisions: string;
  development: string;
  finalResults: string;
  screenshots: {
    caption: string;
    image?: string;
    aspect: '16:9' | '4:3';
    variant?: 'specimen' | 'crop-detail' | 'crop-wide';
  }[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  status: string;
  role: string;
  shortDescription: string;
  coverImage?: string;
  coverAlt: string;
  visualType: 'image' | 'specimen';
  motif?: 'sentinel' | 'dosetix';
  layoutSpan: 'wide' | 'half';
  tools: string[];
  stackNote?: string;
  contributions: string[];
  caseStudy: ProjectCaseStudy;
}

export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  items: string[];
}

export interface TimelineEntry {
  id: string;
  type: 'Work' | 'Leadership' | 'Education' | 'Certification';
  status?: string;
  period: string;
  title: string;
  organization: string;
  location: string;
  description: string;
  highlights: string[];
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  kind: 'Simulation' | 'Certification' | 'Workshop' | 'Participation' | 'Publication';
  date?: string;
  credentialId?: string;
  note?: string;
}

export interface CredentialGroup {
  id: string;
  title: string;
  items: CredentialItem[];
}

export interface ProcessStage {
  index: string;
  title: string;
  tagline: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  deliverables: string[];
  projectTypeValue: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  url: string;
  isConfigured: boolean;
}

/**
 * CENTRALIZED PORTFOLIO DATA
 * Replace all bracketed placeholders below with your actual details,
 * links, project narratives, and resume PDF path. No component edits required.
 */
export const portfolioData = {
  personal: {
    brandMark: 'Sibaprasad Panigrahy',
    fullName: 'Sibaprasad Panigrahy',
    professionalTitle: 'Aspiring Blockchain Engineer',
    headlineLines: [
      'Exploring the future',
      'of decentralized',
      'technology.',
    ],
    introduction:
      "I'm Sibaprasad Panigrahy, a Computer Science student specializing in Blockchain Technology, passionate about exploring Web3, decentralized systems and emerging technologies.",
    location: 'Bengaluru, India',
    timezone: 'IST',
    availability: 'Open to internships and freelance projects.',
    email: 'sibaprasadpanigrahy00@gmail.com',
    emailHref: 'mailto:sibaprasadpanigrahy00@gmail.com',
    copyrightYear: new Date().getFullYear(),
  },

  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Expertise', href: '#expertise' },
    { label: 'Experience', href: '#experience' },
  ],

  marqueeItems: [
    'Selected Work',
    'Digital Product Design',
    'Creative Frontend Development',
    'Brand & Art Direction',
    'Interactive Systems',
    'Case Studies',
  ],

  projects: [
    {
      id: 'sentinel-ai',
      index: '01',
      title: 'SENTINEL.AI',
      category: 'AI / Clinical Intelligence',
      year: 'In Development',
      status: 'In Development',
      role: 'Solo Developer',
      shortDescription:
        'An AI-powered clinical intelligence and prioritization platform.',
      coverAlt:
        'Minimal geometric clinical signal schematic representing SENTINEL.AI',
      visualType: 'specimen',
      motif: 'sentinel',
      layoutSpan: 'half',
      tools: [
        'React 19',
        'TypeScript',
        'Vite',
        'Tailwind CSS 4',
        'Node.js',
        'Express',
        'Google Gen AI SDK (@google/genai)',
        'Firebase / Firestore',
        'Recharts',
        'ws',
        'Lucide React',
        'Motion',
      ],
      stackNote:
        'Technology stack documented in the repository README.md and package.json. Presence of a dependency or config file does not by itself indicate a fully configured production integration.',
      contributions: [
        'Concept and planning',
        'UI/UX design',
        'Frontend development',
        'Backend and APIs',
        'Database and integrations',
        'AI features and prompts',
        'Testing and debugging',
        'Deployment and documentation',
      ],
      caseStudy: {
        overview:
          'SENTINEL.AI is a healthcare decision-support platform designed to help healthcare professionals review approved medical images and clinical datasets, surface potential disease-related signals, and organize cases for further assessment. It is intended to support clinical review—not replace a qualified healthcare professional or provide an autonomous diagnosis.',
        challenge:
          'Healthcare teams often review large volumes of medical images and clinical information manually, making it time-consuming to surface cases that warrant closer assessment.',
        goals: [
          'Accept supported medical images or structured clinical datasets',
          'Validate and prepare submitted data for analysis',
          'Organize cases into configurable review queues for further assessment',
        ],
        research:
          'Planned as a clinical review workspace pairing model outputs with original data and clinical context rather than presenting standalone automated conclusions.',
        creativeProcess:
          'Solo-led concept and planning, UI/UX design, frontend and backend architecture, database integration planning, and iterative documentation.',
        designDecisions:
          'No project screenshots are shown yet while the platform remains in active development.',
        development:
          'Repository uses React 19, TypeScript, Vite, Tailwind CSS 4, Node.js / Express, tsx, @google/genai, Firebase / Firestore config files, Recharts, Lucide React, Motion, and ws.',
        finalResults:
          'Currently in active development. No completed production metrics, clinical validation claims, or awards are reported.',
        screenshots: [],
        liveUrl: '',
        repoUrl: 'https://github.com/sibaprasad-afk/SENTINEL.AI',
      },
    },
    {
      id: 'dosetix',
      index: '02',
      title: 'Dosetix.com',
      category: 'AI / Health Safety',
      year: 'In Development',
      status: 'In Development',
      role: 'Solo Developer',
      shortDescription:
        'An AI-powered Indian OTC medicine safety checker that helps users understand medicine interactions and potential safety risks.',
      coverAlt:
        'Minimal geometric compound pairing lattice representing Dosetix.com',
      visualType: 'specimen',
      motif: 'dosetix',
      layoutSpan: 'half',
      tools: [
        'Next.js 14',
        'TypeScript',
        'Supabase',
        'Anthropic Claude',
        'Node.js',
        'Express',
        'PostgreSQL',
        'Prisma',
        'JWT',
        'Razorpay',
        'Winston',
        'express-validator',
      ],
      stackNote:
        'Stack documented across the repository readme.md (Next.js 14 / Supabase / Anthropic Claude app and Express / PostgreSQL / Prisma API) and package.json manifest. Project is currently in development.',
      contributions: [
        'Concept and planning',
        'UI/UX design',
        'Frontend development',
        'Backend and APIs',
        'Database and integrations',
        'AI features and prompts',
        'Testing and debugging',
        'Deployment and documentation',
      ],
      caseStudy: {
        overview:
          'Dosetix.com is an AI-powered Indian OTC medicine safety checker designed to help users understand potential medicine interactions and safety risks before taking over-the-counter combinations.',
        challenge:
          'Over-the-counter medicines in India frequently share overlapping active ingredients, making accidental duplication or interaction risks easy to overlook.',
        goals: [
          'Help users review Indian OTC medicine combinations clearly',
          'Surface potential duplicate ingredients and interaction warnings',
          'Provide plain-language AI explanations alongside structured safety checks',
        ],
        research:
          'Documented architecture pairs structured safety-rule logic (duplicate ingredients, NSAID stacking, antibiotic overlap, NSAID + antacid, and hidden paracetamol checks) with an AI explanation layer.',
        creativeProcess:
          'Solo-led concept and planning, UI/UX design, API specification, database schema planning, AI prompt design, and ongoing documentation.',
        designDecisions:
          'No project screenshots are shown yet while the repository remains in active development.',
        development:
          'Repository documentation describes a Next.js 14, TypeScript, Supabase, and Anthropic Claude web stack alongside a Node.js, Express 4, PostgreSQL, Prisma 5, JWT, Razorpay, Winston, and express-validator REST API.',
        finalResults:
          'Currently in active development. No completed production metrics or clinical certifications are claimed.',
        screenshots: [],
        liveUrl: '',
        repoUrl: 'https://github.com/sibaprasad-afk/Dosetix.com',
      },
    },
  ] as Project[],

  about: {
    heading:
      'Exploring blockchain systems through curiosity, discipline and hands-on practice.',
    portrait: {
      image: '/assets/sibaprasad-portrait.webp',
      alt: 'Portrait of Sibaprasad Panigrahy seated outdoors against green foliage and white blossoms',
      caption:
        '“Curious by nature. Driven by technology. Building toward a decentralized future.”',
    },
    introParagraphs: [
      "I'm Sibaprasad Panigrahy, a third-year Computer Science and Engineering student at Jain (Deemed-to-be University), specializing in Blockchain Technology.",
      "I'm passionate about exploring blockchain, Web3, decentralized systems and emerging technologies. My interests include Python, Solidity, Ethereum and smart contract development.",
      'I enjoy learning through research, experimentation and hands-on practice, continuously developing my technical knowledge and problem-solving abilities.',
      "I'm currently open to internship opportunities and freelance projects where I can learn, contribute and grow.",
    ],
    journey: {
      title: 'HOW IT STARTED',
      paragraphs: [
        'My interest in blockchain technology began with curiosity about Bitcoin and cryptocurrency. As I explored the technology behind digital currencies, I became increasingly interested in the ideas of decentralization, transparency and peer-to-peer systems.',
        "That curiosity gradually grew into an interest in Web3 and decentralized applications. Today, I'm exploring blockchain development, learning Solidity and Ethereum, and building my understanding through hands-on practice.",
      ],
    },
    strengths: {
      title: 'WHAT DEFINES MY APPROACH',
      items: [
        'Problem-solving',
        'Logical thinking',
        'Quick learning',
        'Research and curiosity',
        'Creativity',
        'Adaptability',
        'Teamwork and collaboration',
        'Consistency and discipline',
        'Leadership and taking initiative',
      ],
    },
    careerGoals: {
      title: "WHERE I'M HEADED",
      paragraphs: [
        'My long-term goal is to build a career in blockchain engineering and contribute to the evolving Web3 ecosystem.',
        'I aspire to become a skilled Blockchain Engineer and Smart Contract Developer, create meaningful decentralized applications, and gain experience working with innovative blockchain companies.',
        'As I continue learning and growing, I also aim to turn my ideas into impactful products and eventually build something of my own in the blockchain and Web3 space.',
      ],
    },
    educationSummary: [
      {
        label: 'Institution',
        value: 'Jain (Deemed-to-be University)',
      },
      {
        label: 'Degree',
        value: 'B.Tech – Computer Science and Engineering',
      },
      {
        label: 'Specialization',
        value: 'Blockchain Technology',
      },
      {
        label: 'Duration',
        value: '2024–2028',
      },
      {
        label: 'Current Status',
        value: 'Third-year student (Expected 2028)',
      },
    ],
    details: [
      {
        label: 'Location',
        value: 'Bengaluru, India',
      },
      {
        label: 'Institution',
        value: 'Jain (Deemed-to-be University)',
      },
      {
        label: 'Degree',
        value: 'B.Tech – Computer Science and Engineering',
      },
      {
        label: 'Specialization',
        value: 'Blockchain Technology',
      },
      {
        label: 'Duration',
        value: '2024–2028 · Third-year student',
      },
      {
        label: 'Availability',
        value: 'Open to internships and freelance projects.',
      },
    ],
  },

  expertise: [
    {
      id: 'programming-languages',
      title: 'Programming Languages',
      summary: 'Core languages used for problem-solving, scripting, and smart contract learning.',
      items: ['Python', 'Solidity'],
    },
    {
      id: 'blockchain-technologies',
      title: 'Blockchain Technologies',
      summary: 'Foundational ecosystems and environments focused on decentralized development.',
      items: ['Ethereum', 'Smart Contract Development', 'Remix IDE'],
    },
    {
      id: 'development-tools',
      title: 'Development Tools',
      summary: 'Everyday editor and version-control tooling for code and collaboration.',
      items: ['Visual Studio Code', 'Git', 'GitHub'],
    },
    {
      id: 'design-tools',
      title: 'Design Tools',
      summary: 'Interface planning and visual layout workspace.',
      items: ['Figma'],
    },
  ] as SkillCategory[],

  experience: [
    {
      id: 'exp-gfg',
      type: 'Leadership',
      status: 'Present',
      period: 'Jul 2025 – Present',
      title: 'Creative Head JUSET Campus Body',
      organization: 'GeeksforGeeks',
      location: 'Part-time',
      description:
        'Led the creative team in designing promotional content, event branding, and digital campaigns.',
      highlights: [
        'Creative team leadership',
        'Promotional content',
        'Event branding',
        'Digital campaigns',
      ],
    },
    {
      id: 'exp-cognito',
      type: 'Leadership',
      status: 'Currently serving',
      period: 'Currently serving',
      title: 'Secretary',
      organization: 'The Cognito Club',
      location: 'Student Leadership',
      description:
        'Currently serving as Secretary of The Cognito Club, contributing to student leadership, team coordination, technical event organization and club activities, including involvement in organizing TECH BOSS 2026.',
      highlights: [
        'Student leadership',
        'Team coordination',
        'Technical event organization',
        'TECH BOSS 2026',
      ],
    },
    {
      id: 'exp-sacra',
      type: 'Work',
      status: 'Completed internship',
      period: '18 June 2026 – 18 August 2026',
      title: 'Business Analytics Intern',
      organization: 'Sacra Analytics LLC',
      location: 'Completed internship',
      description:
        'Completed a Business Analytics internship involving exposure to business analytics, AI and technology strategy, Government RFP analysis, SQL, data governance and technology modernization.',
      highlights: [
        'Business Analytics',
        'AI and Technology Strategy',
        'Government RFP Analysis',
        'SQL',
        'Data Governance',
        'Technology Modernization',
      ],
    },
    {
      id: 'exp-tapnex',
      type: 'Work',
      status: 'Completed internship',
      period: 'Jun 2025 – Apr 2026',
      title: 'Operations Intern',
      organization: 'TapNex (Powered by NexGen FC)',
      location: 'India · Remote',
      description:
        'Improved operational workflows, contributing to a 20%+ increase in efficiency, and coordinated with cross-functional teams across projects.',
      highlights: [
        'Operational workflows',
        '20%+ efficiency improvement',
        'Cross-functional coordination',
      ],
    },
    {
      id: 'exp-c3',
      type: 'Leadership',
      status: 'Completed',
      period: 'Nov 2024 – Jul 2025',
      title: 'Outreach Co-Lead',
      organization: 'Crypto Collaborative Cell',
      location: 'Student Leadership',
      description:
        "Led outreach initiatives and partnership activities to expand the community's reach and engagement. Coordinated with student organizations, sponsors, and collaborators for events and programs, contributed to planning and execution of technical, networking, and community-driven events, managed communication strategies to increase participation and visibility, and worked closely with team members to foster collaboration and community growth.",
      highlights: [
        'Outreach & partnerships',
        'Sponsors & student organizations',
        'Technical & networking events',
        'Communication strategies',
        'Community growth',
      ],
    },
    {
      id: 'edu-1',
      type: 'Education',
      status: 'Third-year student',
      period: '2024 – 2028',
      title: 'B.Tech – Computer Science and Engineering',
      organization: 'Jain (Deemed-to-be University)',
      location: 'Bengaluru, India',
      description:
        'Third-year undergraduate student specializing in Blockchain Technology, exploring Web3, decentralized systems, Python, Solidity, Ethereum, and smart contract development through research and hands-on practice.',
      highlights: [
        'Specialization: Blockchain Technology',
        'Current status: Third-year student',
        'Expected graduation: 2028',
      ],
    },
  ] as TimelineEntry[],

  credentials: [
    {
      id: 'certifications-simulations',
      title: 'Certifications & Virtual Job Simulations',
      items: [
        {
          id: 'ey-tech-risk',
          title: 'EY Technology Risk Virtual Job Simulation',
          issuer: 'Forage',
          kind: 'Simulation',
        },
        {
          id: 'imd-weather',
          title: 'Weather Forecasting – Empowering India Since Independence',
          issuer: 'IMD / MyGov',
          kind: 'Certification',
        },
        {
          id: 'euron-azure-ai-900',
          title: 'Master Azure AI-900',
          issuer: 'Euron',
          kind: 'Certification',
        },
      ],
    },
    {
      id: 'workshops',
      title: 'Workshops',
      items: [
        {
          id: 'lyzr-ai-agents',
          title: 'AI Agents Unleashed – Hands-on Workshop',
          issuer: 'Lyzr AI',
          kind: 'Workshop',
        },
        {
          id: 'be10x-ai-tools',
          title: 'AI Tools & ChatGPT Workshop',
          issuer: 'Be10x',
          kind: 'Workshop',
        },
      ],
    },
    {
      id: 'competitions-activities',
      title: 'Competitions & Technical Activities',
      items: [
        {
          id: 'ideathon-2026',
          title: 'Ideathon 2026',
          issuer: 'Centre for Grassroots Research & Innovation',
          kind: 'Participation',
        },
        {
          id: 'vibeathon-2026',
          title: 'Vibeathon 2026',
          issuer: 'The Cognito Club',
          kind: 'Participation',
        },
        {
          id: 'faceless-2025',
          title: 'Faceless 2025 – OSINT Competition',
          issuer: 'Manipal Institute of Technology',
          kind: 'Participation',
        },
        {
          id: 'nammasuraksha-2025',
          title: 'NammaSuraksha 2025 National Level Hackathon',
          issuer: 'Presidency University',
          kind: 'Participation',
        },
        {
          id: 'tagx-2k25',
          title: 'TAGX 2K25',
          issuer: 'The Cloud Club',
          kind: 'Participation',
        },
      ],
    },
    {
      id: 'publication',
      title: 'Publication',
      items: [
        {
          id: 'plastic-flowers',
          title: 'Certificate of Publication – Plastic Flowers',
          issuer: "Writer's Pocket",
          kind: 'Publication',
        },
      ],
    },
  ] as CredentialGroup[],

  process: [
    {
      index: '01',
      title: 'Discover',
      tagline: 'Understanding the problem and objectives.',
      description:
        'Clarifying goals, constraints, audience expectations, and the core criteria that define a thoughtful solution.',
    },
    {
      index: '02',
      title: 'Research',
      tagline: 'Exploring context, users and possibilities.',
      description:
        'Gathering references, auditing existing patterns, and studying real behaviors before committing to an aesthetic direction.',
    },
    {
      index: '03',
      title: 'Concept',
      tagline: 'Developing ideas and creative direction.',
      description:
        'Shaping structural narratives, visual tone, typography, and motion principles into a cohesive point of view.',
    },
    {
      index: '04',
      title: 'Design',
      tagline: 'Transforming ideas into visual experiences.',
      description:
        'Building crisp layouts, balanced spacing, modular systems, and interactive prototypes across desktop and mobile.',
    },
    {
      index: '05',
      title: 'Build',
      tagline: 'Turning concepts into functional products.',
      description:
        'Engineering clean, responsive interfaces with semantic markup, smooth transitions, and attention to real-world states.',
    },
    {
      index: '06',
      title: 'Refine',
      tagline: 'Testing, improving and polishing the result.',
      description:
        'Reviewing contrast, typography cadence, edge cases, loading behavior, and subtle details until everything feels intentional.',
    },
  ] as ProcessStage[],

  services: [
    {
      id: 'service-smart-contracts',
      index: '01',
      title: 'Smart Contract Development',
      description:
        'Solidity-based smart contract development, with a focus on understanding contract logic, implementing functionality and exploring Ethereum-based solutions.',
      deliverables: ['Solidity', 'Smart Contract Logic', 'Ethereum'],
      projectTypeValue: 'Smart Contract Development',
    },
    {
      id: 'service-web3-prototyping',
      index: '02',
      title: 'Ethereum & Web3 Prototyping',
      description:
        'Exploring Ethereum and decentralized application concepts through practical prototypes and hands-on blockchain development.',
      deliverables: ['Ethereum', 'Remix IDE', 'Web3 Concepts'],
      projectTypeValue: 'Ethereum & Web3 Prototyping',
    },
    {
      id: 'service-blockchain-research',
      index: '03',
      title: 'Blockchain Research',
      description:
        'Researching blockchain technology, decentralized systems, Web3 concepts and emerging applications to explore practical solutions.',
      deliverables: ['Decentralized Systems', 'Web3 Research', 'Concept Analysis'],
      projectTypeValue: 'Blockchain Research',
    },
    {
      id: 'service-python',
      index: '04',
      title: 'Python Development',
      description:
        'Python programming, scripting and small-scale development solutions focused on logical problem-solving and practical applications.',
      deliverables: ['Python', 'Scripting', 'Problem-Solving'],
      projectTypeValue: 'Python Development',
    },
    {
      id: 'service-figma',
      index: '05',
      title: 'Figma UI Wireframing',
      description:
        'Creating basic interface layouts, wireframes and visual concepts in Figma to communicate ideas and improve interface clarity.',
      deliverables: ['Figma', 'Wireframes', 'Interface Layouts'],
      projectTypeValue: 'Figma UI Wireframing',
    },
    {
      id: 'service-documentation',
      index: '06',
      title: 'Technical Research & Documentation',
      description:
        'Technical research, organizing development ideas and preparing clear documentation for programming and blockchain-related projects.',
      deliverables: ['Technical Research', 'Project Organization', 'Documentation'],
      projectTypeValue: 'Technical Research & Documentation',
    },
  ] as ServiceItem[],

  resume: {
    summary:
      'Computer Science and Engineering student specializing in Blockchain Technology, with an interest in decentralized systems, Web3 and smart contract development. Experienced in business analytics internship work, student leadership and technical event coordination. Interested in applying analytical thinking, curiosity and technical learning to meaningful technology projects.',
    capabilities: [
      'Python',
      'Solidity',
      'Ethereum',
      'Smart Contract Development',
      'Remix IDE',
      'Visual Studio Code',
      'Git',
      'GitHub',
      'Figma',
    ],
    projectsNote: 'SENTINEL.AI and Dosetix.com are currently in active development.',
    pdfUrl: '', // Set '/resume.pdf' only after placing a generated PDF in /public/resume.pdf
    lastUpdated: '2026',
  },

  socials: [
    {
      label: 'GitHub',
      handle: 'sibaprasad-afk',
      url: 'https://github.com/sibaprasad-afk',
      isConfigured: true,
    },
    {
      label: 'LinkedIn',
      handle: 'sibaprasad-panigrahy',
      url: 'https://www.linkedin.com/in/sibaprasad-panigrahy-371920325/',
      isConfigured: true,
    },
    {
      label: 'Email',
      handle: 'sibaprasadpanigrahy00@gmail.com',
      url: 'mailto:sibaprasadpanigrahy00@gmail.com',
      isConfigured: true,
    },
  ] as SocialLink[],

  contact: {
    headingLines: ['Have an idea?', "Let's make it happen."],
    lead:
      'Whether you are hiring for a full-time role, exploring an internship, or planning a freelance project, share a few details below to start a conversation.',
    projectTypes: [
      'Internship / Career Opportunity',
      'Smart Contract Development',
      'Ethereum & Web3 Prototyping',
      'Blockchain Research',
      'Python Development',
      'Figma UI Wireframing',
      'Technical Research & Documentation',
      'General Collaboration',
    ],
    backendConfigured: true,
    formEndpoint: 'https://formsubmit.co/ajax/sibaprasadpanigrahy00@gmail.com',
  },
};
