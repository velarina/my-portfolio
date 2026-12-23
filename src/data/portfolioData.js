export const siteMeta = {
  brand: 'velarina.',
  fullName: 'Velarina Nurmalakana',
  role: 'Cloud and system architecture',
  yearLabel: 'Portfolio 2026',
  locationBadge: 'Jakarta, Indonesia · Cloud Track',
  email: 'velarina.n@gmail.com',
  githubUrl: 'https://github.com/velarina',
  linkedinUrl: 'https://www.linkedin.com/in/velarina',
  // Replace with '/Velarina-Nurmalakana-CV.pdf' once you place your PDF in /public
  cvNavHref: '#contact',
  cvFooterHref: '#contact',
  portraitUrl: '/images/portrait.jpg',
  copyright: '© 2026 Velarina Nurmalakana',
  tagline: 'Head in the cloud. Grounded in logic.',
};

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Approach', href: '#approach' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Honors', href: '#honors' },
];

export const impactMetrics = [
  {
    value: '500+',
    label: 'Enterprise REST/SOAP API and security tests',
    dotClass: 'bg-sky-blue',
    mobileRightBorder: true,
  },
  {
    value: '4x',
    label: 'AWS Academy specialized tracks',
    dotClass: 'bg-soft-sage',
    mobileRightBorder: false,
  },
  {
    value: '30%',
    label: 'Database query join reduction',
    dotClass: 'bg-sky-blue',
    mobileRightBorder: true,
  },
  {
    value: '3.83',
    label: 'GPA and 2x Outstanding Student Award',
    dotClass: 'bg-soft-sage',
    mobileRightBorder: false,
  },
];

export const approachSteps = [
  {
    number: '01',
    numberClass: 'text-sky-blue-deep',
    icon: 'analytics',
    iconWrapClass: 'bg-sky-pill text-sky-blue-deep',
    title: 'Analyze and align',
    description:
      'Translate business goals, BRDs, and Interface Agreements into unambiguous SRS documents, UML sequence flows, and clear system boundaries.',
  },
  {
    number: '02',
    numberClass: 'text-sage-deep',
    icon: 'account_tree',
    iconWrapClass: 'bg-sage-pill text-sage-deep',
    title: 'Architect and provision',
    description:
      'Design hybrid and AWS cloud topologies, then codify infrastructure using declarative Terraform modules and multi-service Docker Compose stacks.',
  },
  {
    number: '03',
    numberClass: 'text-sky-blue-deep',
    icon: 'verified_user',
    iconWrapClass: 'bg-butter-soft text-deep-slate',
    title: 'Validate and harden',
    description:
      'Verify payload contracts, SSO flows, and tokenization security across REST/SOAP endpoints and pre-production releases before cutover.',
  },
];

export const projectFilters = [
  { id: 'featured', label: 'Featured' },
  { id: 'cloud', label: 'Cloud & IaC' },
  { id: 'enterprise', label: 'Enterprise & API' },
  { id: 'system', label: 'System Design' },
];

export const flagshipProjects = [
  {
    id: 'terraform-aws',
    category: 'cloud',
    diagramKey: 'terraform',
    diagramBgClass: 'bg-cloud-tint',
    domainLabel: 'Infrastructure as Code',
    accentTextClass: 'text-sky-blue-deep',
    title: 'AWS IaC Provisioning with Terraform',
    description:
      'Built declarative Terraform configurations using variables, reusable modules, and state workflows to standardize AWS init, plan, apply, and destroy pipelines and eliminate manual console drift.',
    tags: ['Terraform (HCL)', 'AWS', 'IaC', 'Git'],
    ctaLabel: 'GitHub Repo ↗',
    ctaHref: 'https://github.com/velarina/IaC-Terraform',
    external: true,
  },
  {
    id: 'docker-magicstream',
    category: 'cloud',
    diagramKey: 'docker',
    diagramBgClass: 'bg-sage-mist',
    domainLabel: 'Containerization and DevOps',
    accentTextClass: 'text-sage-deep',
    title: 'Docker-MagicStreamApp Orchestration',
    description:
      'Containerized a full-stack React, API, and MongoDB stack using Docker Compose. Diagnosed stale layer-caching builds and missing runtime configs, resolving them via --no-cache rebuilds and dynamic env.js injection.',
    tags: ['Docker', 'Docker Compose', 'MongoDB', 'React'],
    ctaLabel: 'GitHub Repo ↗',
    ctaHref: 'https://github.com/velarina/Docker-MagicStreamApp',
    external: true,
  },
  {
    id: 'telkomsel-crmbe',
    category: 'enterprise',
    diagramKey: 'crmbe',
    diagramBgClass: 'bg-sage-mist',
    domainLabel: 'Enterprise Integration',
    accentTextClass: 'text-sage-deep',
    title: 'Telkomsel CRMBE: DPP Tokenization & API SIT',
    description:
      'Authored the formal Software Requirements Specification (SRS) for the Data Protection Platform tokenization transition. Analyzed BRD/IFA/UML flows across 3+ telecom initiatives and ran 500+ REST/SOAP API and security scenarios.',
    tags: ['SRS/BRD/IFA', 'REST/SOAP', 'Tokenization', 'Postman'],
    ctaLabel: 'Architecture Summary →',
    ctaHref: '#experience',
    external: false,
  },
  {
    id: 'terra-fitchoice',
    category: 'system',
    diagramKey: 'terra',
    diagramBgClass: 'bg-cloud-tint',
    domainLabel: 'System Architecture',
    accentTextClass: 'text-sky-blue-deep',
    title: 'TERRA Hybrid-Cloud & FitChoice Blueprint',
    description:
      "Documented hybrid-cloud data-source integration patterns for an AWS-aligned AI/ML and MLOps platform (TERRA), and refactored FitChoice's relational schema via targeted denormalization to cut MySQL query joins by 30%.",
    tags: ['AWS Architecture', 'Hybrid Cloud', 'MySQL', 'ERD/BPMN'],
    ctaLabel: 'View Blueprints →',
    ctaHref: '#toolkit',
    external: false,
  },
];

export const projectArchive = [
  {
    year: '2026',
    name: 'Telkomsel CRMBE: DPP Tokenization & API SIT',
    domain: 'Enterprise & API',
    stack: 'SRS/BRD, REST/SOAP, Postman',
    refLabel: 'Summary →',
    refHref: '#experience',
    external: false,
  },
  {
    year: '2026',
    name: 'By.U Mobile App QA & Regression Suite',
    domain: 'Enterprise & API',
    stack: 'Zephyr Jira, Figma, iOS/Android',
    refLabel: 'Summary →',
    refHref: '#experience',
    external: false,
  },
  {
    year: '2025',
    name: 'AWS IaC Provisioning with Terraform',
    domain: 'Cloud & IaC',
    stack: 'Terraform HCL, AWS VPC, IAM',
    refLabel: 'GitHub ↗',
    refHref: 'https://github.com/velarina/IaC-Terraform',
    external: true,
  },
  {
    year: '2025',
    name: 'Docker-MagicStreamApp Orchestration',
    domain: 'Cloud & IaC',
    stack: 'Docker Compose, React, MongoDB',
    refLabel: 'GitHub ↗',
    refHref: 'https://github.com/velarina/Docker-MagicStreamApp',
    external: true,
  },
  {
    year: '2025',
    name: 'TERRA Hybrid-Cloud & MLOps Blueprint',
    domain: 'System Design',
    stack: 'AWS, Hybrid Ingestion, UML',
    refLabel: 'Blueprints →',
    refHref: '#toolkit',
    external: false,
  },
  {
    year: '2025',
    name: 'FitChoice Relational Schema Refactoring',
    domain: 'System Design',
    stack: 'MySQL, ERD, Denormalization',
    refLabel: 'Blueprints →',
    refHref: '#toolkit',
    external: false,
  },
  {
    year: '2025',
    name: 'AWS Serverless Event & API Gateway Lab',
    domain: 'Cloud & IaC',
    stack: 'Lambda, API Gateway, DynamoDB',
    refLabel: 'GitHub ↗',
    refHref: 'https://github.com/velarina',
    external: true,
  },
  {
    year: '2024',
    name: 'Enterprise Kruchten 4+1 & BPMN Study',
    domain: 'System Design',
    stack: 'BPMN, Kruchten 4+1, TOGAF',
    refLabel: 'Approach →',
    refHref: '#approach',
    external: false,
  },
];

export const toolkitCategories = [
  {
    title: 'Cloud & Infrastructure',
    items:
      'AWS (EC2, VPC, S3, Lambda, API Gateway, DynamoDB, IAM, CloudWatch, CloudFormation), Terraform, Docker, Docker Compose, Kubernetes (basics), Linux CLI.',
  },
  {
    title: 'Architecture & Analysis',
    items:
      'SRS / BRD / IFA, UML (Sequence, Activity, Class), ERD, BPMN, Kruchten 4+1, SDLC, Agile, TOGAF & SABSA concepts.',
  },
  {
    title: 'API, Security & Quality',
    items:
      'RESTful & SOAP APIs, SSO Auth, Tokenization & Encryption checks, JSON / XML / YAML, Postman, SIT, Zephyr for Jira.',
  },
  {
    title: 'Data, Languages & Tools',
    items:
      'MySQL, MongoDB, Python (Pandas, NumPy), JavaScript, Java, Git & GitHub, Figma, VS Code.',
  },
];

export const experienceCompany = {
  period: 'Feb 2026 to Present',
  organization: 'Phintraco Consulting, Jakarta, Indonesia',
  roles: [
    {
      title: 'Business Analyst, Telkomsel CRMBE',
      description:
        'Authored DPP tokenization SRS, mapped 3+ enterprise telecom backend flows, and executed 500+ REST/SOAP API and security SIT cases across 20+ endpoints.',
    },
    {
      title: 'Quality Assurance, By.U Mobile App',
      description:
        'Built functional test scenarios from Figma UI/UX designs, ran Android/iOS pre-production regression checks, and coordinated defect resolution in Zephyr for Jira.',
    },
  ],
};

export const educationCredentials = [
  {
    period: '2023 to 2027 (Expected)',
    periodClass: 'text-sky-blue-deep',
    borderAccentClass: 'border-l-sky-blue',
    title: 'BINUS University',
    description:
      'B.Sc. Information Systems (Cloud Computing Track), GPA 3.83/4.00. Outstanding Student Award 2024 & 2026.',
  },
  {
    period: '2025',
    periodClass: 'text-sage-deep',
    borderAccentClass: 'border-l-soft-sage',
    title: 'AWS Academy Credentials',
    description:
      '4 completed tracks: Cloud Architecting, Cloud Data Engineer, Cloud Machine Learning, Cloud Foundations.',
  },
  {
    period: 'Certifications',
    periodClass: 'text-muted-slate',
    borderAccentClass: 'border-l-butter-yellow',
    title: 'Additional Credentials',
    description:
      'IBM Granite Code Generation & Optimization; Kaggle Intro to ML & AI Ethics.',
  },
];

export const featuredCompetitions = [
  {
    id: 'duolingo-thinkcell',
    lang: 'EN',
    caseType: 'Product Growth & Monetization',
    pillClass: 'bg-[#DCEAF7]',
    metaTag: '2026 · Global',
    badge: 'Product Growth & Monetization',
    accentTextClass: 'text-[#3F6693]',
    title: 'Think-Cell Global Case Competition 2026 — Duolingo',
    description:
      'Diagnosed why bookings growth slowed from ~40% to 8% YoY despite 41% revenue CAGR and 84% retention (only ~9% of 140.6M MAUs paid; 73% felt unprepared to speak). Identified pop-culture immersion as a differentiated path to paid fluency.',
    captions: [
      'Into the Duoverse: Turning Daily Habits into Paid Value',
      'Growth diagnosis: 8% YoY bookings slowdown',
      'Pop-culture immersion path to paid fluency',
    ],
    slideImages: [
      '/images/competitions/duolingo-1.jpg',
      '/images/competitions/duolingo-2.jpg',
      '/images/competitions/duolingo-3.jpg',
    ],
  },
  {
    id: 'tnb-aura',
    lang: 'EN',
    caseType: 'Venture Capital & Investment Thesis',
    pillClass: 'bg-[#DDECE7]',
    metaTag: 'VC Case',
    badge: 'Venture Capital & Investment Thesis',
    accentTextClass: 'text-[#4A7568]',
    title: 'TNB Aura Capital Ventures — Agentic-AI Cybersecurity',
    description:
      'Evaluated cloud-native, identity-first zero-trust opportunities in a $612.92B global market (Indonesia 20.79% CAGR). Mapped a 3-stage value chain and hyperscaler stakeholder matrix (AWS, Azure, GCP, NIST) showing midstream integration drives margins.',
    captions: [
      'Agentic-AI Hyperautomation Cybersecurity',
      'Industry overview: $612.92B global market',
      '3-stage value chain & hyperscaler stakeholder matrix',
    ],
    slideImages: [
      '/images/competitions/tnb-aura-1.jpg',
      '/images/competitions/tnb-aura-2.png',
      '/images/competitions/tnb-aura-3.jpg',
    ],
  },
  {
    id: 'fik-fair',
    lang: 'ID',
    caseType: 'Strategic Pivot & Decision Modeling',
    pillClass: 'bg-[#F7E8B5]',
    metaTag: '★ 2nd Place',
    badge: 'Strategic Pivot & Decision Modeling',
    accentTextClass: 'text-[#242A33]',
    title: "FIK FAIR UPN 'Veteran' Jakarta 2025 — VCC SaaS Pivot",
    description:
      'Scored Enterprise vs. SMB expansion for an ESG SaaS (18% churn; 1.29:1 LTV:CAC) using TOPSIS weighing NPV, payback, and technical scalability risk. Recommended the SMB pivot (78.1% score, Rp 73.19B NPV, 2.0-year payback).',
    captions: [
      'SCALE: ESG SaaS Transformation Strategy',
      'Background analysis: ESG software market & unit economics',
      'TOPSIS scoring & Severity-Occurrence risk matrix',
    ],
    slideImages: [
      '/images/competitions/fikfair-1.jpg',
      '/images/competitions/fikfair-2.png',
      '/images/competitions/fikfair-3.png',
    ],
  },
];

export const moreCompetitions = [
  {
    id: 'asean-sbn',
    year: '2025',
    title: 'ASEAN SBN (H2B Maritime Hydrogen)',
    caseType: 'Market Entry & Ecosystem Strategy',
    pillClass: 'bg-[#DDECE7]',
    outcome: 'Regional Paper · Value Chain',
    subtitle: 'H2B: From Hydrogen to Business & Beyond (ADuHyDrogen Team)',
    triggerLabel: 'Preview Paper ↗',
    format: 'paper',
    lang: 'EN',
    extra: false,
    eyebrow: '2025 · ASEAN SBN Regional Paper',
    slides: [
      {
        tag: 'Cover page',
        image: '/images/competitions/asean-h2b-1.jpg',
      },
      {
        tag: 'Chapter I · Industry Overview',
        image: '/images/competitions/asean-h2b-2.jpg',
      },
      {
        tag: 'Chapter II · FCEV Value Chain & Positioning',
        image: '/images/competitions/asean-h2b-3.jpg',
      },
    ],
  },
  {
    id: 'zurich-ibcc',
    year: '2025',
    title: 'Zurich IBCC ITB (Human Edge)',
    caseType: 'Market Segmentation & Risk Strategy',
    pillClass: 'bg-[#DCEAF7]',
    outcome: 'National Paper · Micro-insurance',
    subtitle: 'Human Edge: The Power Beyond AI (AVA Consulting)',
    triggerLabel: 'Preview Paper ↗',
    format: 'paper',
    lang: 'EN',
    extra: false,
    eyebrow: '2025 · Zurich IBCC ITB National Paper',
    slides: [
      {
        tag: 'Cover page',
        image: '/images/competitions/zurich-1.jpg',
      },
      {
        tag: 'Consumer Trends · Resilient Voyager Segment',
        image: '/images/competitions/zurich-2.jpg',
      },
      {
        tag: 'VRIO Analysis & Critical Gaps',
        image: '/images/competitions/zurich-3.jpg',
      },
    ],
  },
  {
    id: 'rise-its',
    year: '2025',
    title: 'RISE Business Case ITS x Telkomsel',
    caseType: 'Enterprise ESG & Systems Integration',
    pillClass: 'bg-[#DCEAF7]',
    outcome: 'Semifinalist · 20 siloed units',
    subtitle: 'Enterprise ESG & Systems Integration across 20 siloed subsidiaries',
    triggerLabel: 'Preview Paper ↗',
    format: 'paper',
    lang: 'ID',
    extra: false,
    eyebrow: '2025 · Semifinalist · RISE ITS x Telkomsel',
    slides: [
      {
        tag: 'Cover page',
        image: '/images/competitions/rise-1.jpg',
      },
      {
        tag: 'SWOT-TOWS (IFE-EFE) & Organizational Analysis',
        image: '/images/competitions/rise-2.png',
      },
    ],
  },
  {
    id: 'luxrubber-180dc',
    year: '2025',
    title: '180DC ITS & UB x BP Consulting (LuxRubber)',
    caseType: 'Corporate Turnaround & Audit',
    pillClass: 'bg-[#F7E8B5]',
    outcome: '★ 2nd Place · SCQ & TOWS',
    subtitle: 'A Two-Track Strategy: Building the Future, Preserving the Core',
    triggerLabel: 'Preview Deck ↗',
    format: 'deck',
    lang: 'EN',
    extra: false,
    eyebrow: '2025 · ★ 2nd Place · LuxRubber Turnaround',
    slides: [
      {
        tag: 'Cover slide',
        image: '/images/competitions/luxrubber-1.jpg',
      },
      {
        tag: 'SCQ & Issue Tree Analysis',
        image: '/images/competitions/luxrubber-2.jpg',
      },
      {
        tag: "Porter's Five Forces & TOWS Analysis",
        image: '/images/competitions/luxrubber-3.jpg',
      },
    ],
  },
  {
    id: 'coolwater-180dc',
    year: '2025',
    title: '180DC UNJ x BP Consulting (Cool Water)',
    caseType: 'Go-To-Market & PMF',
    pillClass: 'bg-[#DDECE7]',
    outcome: 'Eco 400ml Launch',
    subtitle: 'Capturing the Eco-Conscious Generation: Cool Water Eco 400ml',
    triggerLabel: 'Preview Deck ↗',
    format: 'deck',
    lang: 'EN',
    extra: true,
    eyebrow: '2025 · 180DC Cool Water Eco 400ml',
    slides: [
      {
        tag: 'Cover slide',
        image: '/images/competitions/coolwater-1.jpg',
      },
      {
        tag: 'Background Analysis',
        image: '/images/competitions/coolwater-2.jpg',
      },
      {
        tag: 'Issue Tree & Gap Finding',
        image: '/images/competitions/coolwater-3.jpg',
      },
    ],
  },
  {
    id: 'unair-ot',
    year: '2025',
    title: 'NBCC UNAIR x Orang Tua Group',
    caseType: 'Cost-Sensitive ESG',
    pillClass: 'bg-[#F7E8B5]',
    outcome: 'FMCG Sustainability',
    subtitle: 'SMART Strategy: Membangun Keberlanjutan dari Warung hingga Pabrik',
    triggerLabel: 'Preview Deck ↗',
    format: 'deck',
    lang: 'ID',
    extra: true,
    eyebrow: '2025 · NBCC UNAIR x Orang Tua Group',
    slides: [
      {
        tag: 'Cover slide',
        image: '/images/competitions/unair-ot-1.jpg',
      },
      {
        tag: 'Executive Summary · Bank Sampah Warung OT',
        image: '/images/competitions/unair-ot-2.jpg',
      },
      {
        tag: 'Background Analysis · Circular Scale',
        image: '/images/competitions/unair-ot-3.png',
      },
    ],
  },
  {
    id: 'mandiri-bcc',
    year: '2024',
    title: 'Mandiri BCC',
    caseType: 'Market Strategy & Digital Concept',
    pillClass: 'bg-[#DCEAF7]',
    outcome: 'Mandiri Green Synergy',
    subtitle: 'Bridging Entrepreneurial Empowerment and Sustainable Green Innovation',
    triggerLabel: 'Preview Paper ↗',
    format: 'paper',
    lang: 'EN',
    extra: true,
    eyebrow: '2024 · Mandiri BCC Paper',
    slides: [
      {
        tag: 'Cover page',
        image: '/images/competitions/mandiri-1.jpg',
      },
      {
        tag: 'Appendix · Green Insight Prototype',
        image: '/images/competitions/mandiri-2.jpg',
      },
      {
        tag: 'PESTEL Analysis',
        image: '/images/competitions/mandiri-3.png',
      },
    ],
  },
];
