export const siteMeta = {
  brand: 'velarina.',
  fullName: 'Velarina Nurmalakana',
  role: 'cloud & system architecture',
  yearLabel: 'portfolio 2026',
  locationBadge: 'Jakarta, Indonesia • Cloud Track',
  email: 'velarina.n@gmail.com',
  githubUrl: 'https://github.com/velarina',
  linkedinUrl: 'https://www.linkedin.com/in/velarina',
  // Replace with '/Velarina-Nurmalakana-CV.pdf' once you place your PDF in /public
  cvNavHref: '#contact',
  cvFooterHref: '#top',
  // Replace with '/portrait.jpg' if you place a local photo in /public
  portraitUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrB0mTRMD9ncnMfLYxoNs-TS7cHTdtT8AUsXtlsl_tMglIsmWr8KPhUX6EBxYFoSnwaZJmpwPurlTSAUbNYGv3quplFDhzHVMSJGvXfwfgCe5qx4CjxKW7oR2t7b1s8D6XH4yMdHslWKaeCbzJttnkSBXzc8vwG5BzYXGBtw7eqBmJHArlfQXOXhStnXF0NrOSBvJDMPCN-sKuywcVgG1-ClLuPoTn0XlyrPYdjL9a6uQYFH0TLxb1yFyJgr',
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
    label: 'Enterprise REST/SOAP API & Security Tests',
    dotClass: 'bg-sky-blue',
    mobileRightBorder: true,
  },
  {
    value: '4x',
    label: 'AWS Academy Specialized Tracks',
    dotClass: 'bg-soft-sage',
    mobileRightBorder: false,
  },
  {
    value: '30%',
    label: 'Database Query Join Reduction',
    dotClass: 'bg-sky-blue',
    mobileRightBorder: true,
  },
  {
    value: '3.83',
    label: 'GPA & 2x Outstanding Student Award',
    dotClass: 'bg-soft-sage',
    mobileRightBorder: false,
  },
];

export const approachSteps = [
  {
    number: '/01',
    numberClass: 'text-sky-blue-deep',
    icon: 'analytics',
    iconWrapClass: 'bg-sky-pill text-sky-blue-deep',
    title: 'Analyze & Align',
    description:
      'Translate business goals, BRDs, and Interface Agreements into unambiguous SRS documents, UML sequence flows, and clear system boundaries.',
  },
  {
    number: '/02',
    numberClass: 'text-sage-deep',
    icon: 'account_tree',
    iconWrapClass: 'bg-sage-pill text-sage-deep',
    title: 'Architect & Provision',
    description:
      'Design hybrid and AWS cloud topologies, then codify infrastructure using declarative Terraform modules and multi-service Docker Compose stacks.',
  },
  {
    number: '/03',
    numberClass: 'text-sky-blue-deep',
    icon: 'verified_user',
    iconWrapClass: 'bg-butter-soft text-deep-slate',
    title: 'Validate & Harden',
    description:
      'Verify payload contracts, SSO flows, and tokenization security across REST/SOAP endpoints and pre-production releases before cutover.',
  },
];

export const projectFilters = [
  { id: 'featured', label: 'Featured (4)' },
  { id: 'cloud', label: 'Cloud & IaC' },
  { id: 'enterprise', label: 'Enterprise & API' },
  { id: 'system', label: 'System Design' },
  { id: 'all', label: 'All' },
];

export const flagshipProjects = [
  {
    id: 'terraform-aws',
    category: 'cloud',
    diagramKey: 'terraform',
    diagramBgClass: 'bg-cloud-tint',
    eyebrow: 'INFRASTRUCTURE AS CODE',
    accentTextClass: 'text-sky-blue-deep',
    tagBgClass: 'bg-cloud-tint',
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
    eyebrow: 'CONTAINERIZATION & DEVOPS',
    accentTextClass: 'text-sage-deep',
    tagBgClass: 'bg-sage-mist',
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
    eyebrow: 'ENTERPRISE INTEGRATION',
    accentTextClass: 'text-sage-deep',
    tagBgClass: 'bg-sage-mist',
    title: 'Telkomsel CRMBE — DPP Tokenization & API SIT',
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
    eyebrow: 'SYSTEM ARCHITECTURE',
    accentTextClass: 'text-sky-blue-deep',
    tagBgClass: 'bg-cloud-tint',
    title: 'TERRA Hybrid-Cloud & FitChoice Blueprint',
    description:
      "Documented hybrid-cloud data-source integration patterns for an AWS-aligned AI/ML & MLOps platform (TERRA), and refactored FitChoice's relational schema via targeted denormalization to cut MySQL query joins by 30%.",
    tags: ['AWS Architecture', 'Hybrid Cloud', 'MySQL', 'ERD/BPMN'],
    ctaLabel: 'View Blueprints →',
    ctaHref: '#toolkit',
    external: false,
  },
];

export const projectArchive = [
  {
    year: '2026',
    name: 'Telkomsel CRMBE — DPP Tokenization & API SIT',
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
  period: 'Feb 2026 – Present',
  organization: 'Phintraco Consulting — Jakarta, Indonesia',
  roles: [
    {
      title: 'Business Analyst — Telkomsel CRMBE',
      description:
        'Authored DPP tokenization SRS, mapped 3+ enterprise telecom backend flows, and executed 500+ REST/SOAP API & security SIT cases across 20+ endpoints.',
    },
    {
      title: 'Quality Assurance — By.U Mobile App',
      description:
        'Built functional test scenarios from Figma UI/UX designs, ran Android/iOS pre-production regression checks, and coordinated defect resolution in Zephyr for Jira.',
    },
  ],
};

export const educationCredentials = [
  {
    period: '2023 – Expected 2027',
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
    id: 'fik-fair',
    badge: 'Top 5 National Finalist',
    badgeClass: 'bg-butter-yellow text-deep-slate',
    title: "FIK FAIR UPN 'Veteran' Jakarta 2025",
    description:
      'Earned the highest individual analysis score; pinpointed a Rp 3.44B operational gap using Issue Tree analysis.',
    captions: [
      'Cover Slide • Swipe to preview',
      'Issue Tree • Root-Cause Gap',
      'Impact Model • Rp 3.44B',
    ],
  },
  {
    id: 'rise-its',
    badge: 'Semifinalist',
    badgeClass: 'bg-sky-badge text-deep-slate',
    title: 'RISE Business Case ITS x Telkomsel',
    description:
      'Designed an enterprise ESG and data integration strategy unifying reporting across 20+ subsidiaries.',
    captions: [
      'Cover Slide • Swipe to preview',
      'Benchmark • 20+ Subsidiaries',
      'Roadmap • Data Unification',
    ],
  },
  {
    id: 'tnb-aura',
    badge: 'Venture Case Competitor',
    badgeClass: 'bg-sage-badge text-deep-slate',
    title: 'TNB Aura Capital Ventures',
    description:
      'Architected a 3-stage industry value chain and stakeholder power map to pinpoint high-leverage investment opportunities.',
    captions: [
      'Cover Slide • Swipe to preview',
      'Value Chain • 3-Stage Flow',
      'Power Map • High-Leverage Nodes',
    ],
  },
];

export const moreCompetitions = [
  {
    id: 'unj-bp',
    year: '2025',
    title: '180DC UNJ x BP Consulting',
    subtitle: 'Strategic consulting case analysis & compliance alignment',
    extra: false,
    eyebrow: '2025 • 180DC UNJ × BP CONSULTING',
    slides: [
      {
        tag: 'COVER SLIDE',
        heading: 'Regulatory & Compliance Alignment Framework',
        body: 'Structured governance diagnostic mapping operational workflows against industry compliance benchmarks.',
        footer: '01 / EXECUTIVE SUMMARY',
        accent: 'bg-butter-soft',
      },
      {
        tag: 'DIAGNOSTIC MATRIX',
        heading: 'Risk & Gap Prioritization',
        body: 'Evaluated 4 core compliance bottlenecks across reporting cadence, audit trails, and stakeholder sign-off.',
        footer: '02 / GAP ANALYSIS',
        accent: 'bg-cloud-tint',
      },
      {
        tag: 'ROADMAP',
        heading: 'Phased Implementation Plan',
        body: '90-day quick-win controls paired with automated compliance checkpoints for sustained readiness.',
        footer: '03 / ACTION PLAN',
        accent: 'bg-sage-mist',
      },
    ],
  },
  {
    id: 'its-bp',
    year: '2025',
    title: '180DC ITS & UB x BP Consulting',
    subtitle: 'Data-backed market & operational gap analysis',
    extra: false,
    eyebrow: '2025 • 180DC ITS & UB × BP CONSULTING',
    slides: [
      {
        tag: 'COVER SLIDE',
        heading: 'Market & Operational Efficiency Diagnostic',
        body: 'Quantitative benchmarking across regional operating units to isolate throughput and cost-to-serve gaps.',
        footer: '01 / EXECUTIVE SUMMARY',
        accent: 'bg-cloud-tint',
      },
      {
        tag: 'DATA ANALYSIS',
        heading: 'Segment Performance Variance',
        body: 'Synthesized unit economics and demand elasticity to prioritize high-ROI operational interventions.',
        footer: '02 / BENCHMARKING',
        accent: 'bg-butter-soft',
      },
      {
        tag: 'RECOMMENDATION',
        heading: 'Target Operating Model',
        body: 'Rebalanced resource allocation and standardized KPI tracking across regional teams.',
        footer: '03 / IMPACT',
        accent: 'bg-sage-mist',
      },
    ],
  },
  {
    id: 'unair-ot',
    year: '2025',
    title: 'UNAIR x Orang Tua Group',
    subtitle: 'Commercial sales & partner growth strategy',
    extra: false,
    eyebrow: '2025 • UNAIR × ORANG TUA GROUP',
    slides: [
      {
        tag: 'COVER SLIDE',
        heading: 'FMCG Channel & Partner Growth Strategy',
        body: 'Commercial expansion playbook designed to deepen retail partner retention and regional sell-through.',
        footer: '01 / EXECUTIVE SUMMARY',
        accent: 'bg-sage-mist',
      },
      {
        tag: 'CHANNEL STRATEGY',
        heading: 'Tiered Partner Incentive Model',
        body: 'Aligned margin tiers and sell-out velocity targets across general trade and modern retail partners.',
        footer: '02 / GO-TO-MARKET',
        accent: 'bg-butter-soft',
      },
      {
        tag: 'GROWTH PROJECTION',
        heading: 'Commercial Rollout & KPIs',
        body: 'Targeted SKU bundling and quarterly partner scorecards to lift repeat order frequency.',
        footer: '03 / KPI TARGETS',
        accent: 'bg-cloud-tint',
      },
    ],
  },
  {
    id: 'binus-bcc',
    year: '2024',
    title: 'BINUS Business Case Challenge',
    subtitle: 'Digital transformation roadmap & cloud cost optimization',
    extra: true,
    eyebrow: '2024 • BINUS BUSINESS CASE CHALLENGE',
    slides: [
      {
        tag: 'COVER SLIDE',
        heading: 'Cloud Cost & Digital Modernization Plan',
        body: 'Evaluated legacy infrastructure overhead and proposed a phased cloud-native migration path.',
        footer: '01 / EXECUTIVE SUMMARY',
        accent: 'bg-cloud-tint',
      },
      {
        tag: 'ARCHITECTURE',
        heading: 'Workload Rightsizing & FinOps',
        body: 'Identified idle compute clusters and introduced automated scaling policies to reduce monthly spend.',
        footer: '02 / FINOPS',
        accent: 'bg-sage-mist',
      },
      {
        tag: 'EXECUTION',
        heading: '12-Month Modernization Phasing',
        body: 'Balanced quick-win containerization with long-term managed service adoption.',
        footer: '03 / ROADMAP',
        accent: 'bg-butter-soft',
      },
    ],
  },
];
