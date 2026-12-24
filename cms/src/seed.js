export async function seedDatabase(pool, minioPublicUrl) {
  const portraitUrl = `${minioPublicUrl}/portrait.jpg`;
  const cvUrl = `${minioPublicUrl}/Velarina-Nurmalakana-CV.pdf`;

  // site_meta
  const [metaRows] = await pool.query('SELECT COUNT(*) AS count FROM site_meta');
  if (metaRows[0].count === 0) {
    await pool.query(
      `INSERT INTO site_meta (id, brand, full_name, role, year_label, location_badge, email, github_url, linkedin_url, cv_nav_href, cv_footer_href, portrait_url, copyright, tagline)
       VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        'velarina.',
        'Velarina Nurmalakana',
        'Cloud and system architecture',
        'Portfolio 2026',
        'Jakarta, Indonesia · Cloud Track',
        'velarina.n@gmail.com',
        'https://github.com/velarina',
        'https://www.linkedin.com/in/velarina',
        cvUrl,
        cvUrl,
        portraitUrl,
        '© 2026 Velarina Nurmalakana',
        'Head in the cloud. Grounded in logic.',
      ],
    );
  } else {
    await pool.query(
      `UPDATE site_meta
       SET cv_nav_href = CASE WHEN cv_nav_href IN ('#contact', '#top', '') THEN ? ELSE cv_nav_href END,
           cv_footer_href = CASE WHEN cv_footer_href IN ('#contact', '#top', '') THEN ? ELSE cv_footer_href END
       WHERE id = 1`,
      [cvUrl, cvUrl],
    );
  }

  // impact_metrics
  const [metricRows] = await pool.query('SELECT COUNT(*) AS count FROM impact_metrics');
  if (metricRows[0].count === 0) {
    const metrics = [
      ['500+', 'Enterprise REST/SOAP API and security tests', 'bg-sky-blue', 1, 1],
      ['4x', 'AWS Academy specialized tracks', 'bg-soft-sage', 0, 2],
      ['30%', 'Database query join reduction', 'bg-sky-blue', 1, 3],
      ['3.83', 'GPA and 2x Outstanding Student Award', 'bg-soft-sage', 0, 4],
    ];
    for (const m of metrics) {
      await pool.query(
        'INSERT INTO impact_metrics (value, label, dot_class, mobile_right_border, sort_order) VALUES (?, ?, ?, ?, ?)',
        m,
      );
    }
  }

  // approach_steps
  const [approachRows] = await pool.query('SELECT COUNT(*) AS count FROM approach_steps');
  if (approachRows[0].count === 0) {
    const steps = [
      [
        '01',
        'text-sky-blue-deep',
        'analytics',
        'bg-sky-pill text-sky-blue-deep',
        'Analyze and align',
        'Translate business goals, BRDs, and Interface Agreements into unambiguous SRS documents, UML sequence flows, and clear system boundaries.',
        1,
      ],
      [
        '02',
        'text-sage-deep',
        'account_tree',
        'bg-sage-pill text-sage-deep',
        'Architect and provision',
        'Design hybrid and AWS cloud topologies, then codify infrastructure using declarative Terraform modules and multi-service Docker Compose stacks.',
        2,
      ],
      [
        '03',
        'text-sky-blue-deep',
        'verified_user',
        'bg-butter-soft text-deep-slate',
        'Validate and harden',
        'Verify payload contracts, SSO flows, and tokenization security across REST/SOAP endpoints and pre-production releases before cutover.',
        3,
      ],
    ];
    for (const s of steps) {
      await pool.query(
        'INSERT INTO approach_steps (number, number_class, icon, icon_wrap_class, title, description, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)',
        s,
      );
    }
  }

  // flagship_projects
  const [projRows] = await pool.query('SELECT COUNT(*) AS count FROM flagship_projects');
  if (projRows[0].count === 0) {
    const projects = [
      [
        'terraform-aws',
        'cloud',
        'terraform',
        'bg-cloud-tint',
        '',
        'Infrastructure as Code',
        'text-sky-blue-deep',
        'AWS IaC Provisioning with Terraform',
        'Built declarative Terraform configurations using variables, reusable modules, and state workflows to standardize AWS init, plan, apply, and destroy pipelines and eliminate manual console drift.',
        JSON.stringify(['Terraform (HCL)', 'AWS', 'IaC', 'Git']),
        'GitHub Repo ↗',
        'https://github.com/velarina/IaC-Terraform',
        1,
        1,
      ],
      [
        'docker-magicstream',
        'cloud',
        'docker',
        'bg-sage-mist',
        '',
        'Containerization and DevOps',
        'text-sage-deep',
        'Docker-MagicStreamApp Orchestration',
        'Containerized a full-stack React, API, and MongoDB stack using Docker Compose. Diagnosed stale layer-caching builds and missing runtime configs, resolving them via --no-cache rebuilds and dynamic env.js injection.',
        JSON.stringify(['Docker', 'Docker Compose', 'MongoDB', 'React']),
        'GitHub Repo ↗',
        'https://github.com/velarina/Docker-MagicStreamApp',
        1,
        2,
      ],
      [
        'telkomsel-crmbe',
        'enterprise',
        'crmbe',
        'bg-sage-mist',
        '',
        'Enterprise Integration',
        'text-sage-deep',
        'Telkomsel CRMBE: DPP Tokenization & API SIT',
        'Authored the formal Software Requirements Specification (SRS) for the Data Protection Platform tokenization transition. Analyzed BRD/IFA/UML flows across 3+ telecom initiatives and ran 500+ REST/SOAP API and security scenarios.',
        JSON.stringify(['SRS/BRD/IFA', 'REST/SOAP', 'Tokenization', 'Postman']),
        'Architecture Summary →',
        '#experience',
        0,
        3,
      ],
      [
        'terra-fitchoice',
        'system',
        'terra',
        'bg-cloud-tint',
        '',
        'System Architecture',
        'text-sky-blue-deep',
        'TERRA Hybrid-Cloud & FitChoice Blueprint',
        "Documented hybrid-cloud data-source integration patterns for an AWS-aligned AI/ML and MLOps platform (TERRA), and refactored FitChoice's relational schema via targeted denormalization to cut MySQL query joins by 30%.",
        JSON.stringify(['AWS Architecture', 'Hybrid Cloud', 'MySQL', 'ERD/BPMN']),
        'View Blueprints →',
        '#toolkit',
        0,
        4,
      ],
    ];
    for (const p of projects) {
      await pool.query(
        `INSERT INTO flagship_projects (id, category, diagram_key, diagram_bg_class, image_url, domain_label, accent_text_class, title, description, tags_json, cta_label, cta_href, external, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        p,
      );
    }
  }

  // project_archive
  const [archRows] = await pool.query('SELECT COUNT(*) AS count FROM project_archive');
  if (archRows[0].count === 0) {
    const archive = [
      ['2026', 'Telkomsel CRMBE: DPP Tokenization & API SIT', 'Enterprise & API', 'SRS/BRD, REST/SOAP, Postman', 'Summary →', '#experience', 0, 1],
      ['2026', 'By.U Mobile App QA & Regression Suite', 'Enterprise & API', 'Zephyr Jira, Figma, iOS/Android', 'Summary →', '#experience', 0, 2],
      ['2025', 'AWS IaC Provisioning with Terraform', 'Cloud & IaC', 'Terraform HCL, AWS VPC, IAM', 'GitHub ↗', 'https://github.com/velarina/IaC-Terraform', 1, 3],
      ['2025', 'Docker-MagicStreamApp Orchestration', 'Cloud & IaC', 'Docker Compose, React, MongoDB', 'GitHub ↗', 'https://github.com/velarina/Docker-MagicStreamApp', 1, 4],
      ['2025', 'TERRA Hybrid-Cloud & MLOps Blueprint', 'System Design', 'AWS, Hybrid Ingestion, UML', 'Blueprints →', '#toolkit', 0, 5],
      ['2025', 'FitChoice Relational Schema Refactoring', 'System Design', 'MySQL, ERD, Denormalization', 'Blueprints →', '#toolkit', 0, 6],
      ['2025', 'AWS Serverless Event & API Gateway Lab', 'Cloud & IaC', 'Lambda, API Gateway, DynamoDB', 'GitHub ↗', 'https://github.com/velarina', 1, 7],
      ['2024', 'Enterprise Kruchten 4+1 & BPMN Study', 'System Design', 'BPMN, Kruchten 4+1, TOGAF', 'Approach →', '#approach', 0, 8],
    ];
    for (const a of archive) {
      await pool.query(
        'INSERT INTO project_archive (year, name, domain, stack, ref_label, ref_href, external, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        a,
      );
    }
  }

  // toolkit_categories
  const [tkRows] = await pool.query('SELECT COUNT(*) AS count FROM toolkit_categories');
  if (tkRows[0].count === 0) {
    const categories = [
      ['Cloud & Infrastructure', 'AWS (EC2, VPC, S3, Lambda, API Gateway, DynamoDB, IAM, CloudWatch, CloudFormation), Terraform, Docker, Docker Compose, Kubernetes (basics), Linux CLI.', 1],
      ['Architecture & Analysis', 'SRS / BRD / IFA, UML (Sequence, Activity, Class), ERD, BPMN, Kruchten 4+1, SDLC, Agile, TOGAF & SABSA concepts.', 2],
      ['API, Security & Quality', 'RESTful & SOAP APIs, SSO Auth, Tokenization & Encryption checks, JSON / XML / YAML, Postman, SIT, Zephyr for Jira.', 3],
      ['Data, Languages & Tools', 'MySQL, MongoDB, Python (Pandas, NumPy), JavaScript, Java, Git & GitHub, Figma, VS Code.', 4],
    ];
    for (const c of categories) {
      await pool.query('INSERT INTO toolkit_categories (title, items, sort_order) VALUES (?, ?, ?)', c);
    }
  }

  // experience_meta & roles
  const [expMetaRows] = await pool.query('SELECT COUNT(*) AS count FROM experience_meta');
  if (expMetaRows[0].count === 0) {
    await pool.query(
      'INSERT INTO experience_meta (id, period, organization) VALUES (1, ?, ?)',
      ['Feb 2026 to Present', 'Phintraco Consulting, Jakarta, Indonesia'],
    );
  }
  const [roleRows] = await pool.query('SELECT COUNT(*) AS count FROM experience_roles');
  if (roleRows[0].count === 0) {
    await pool.query('INSERT INTO experience_roles (title, description, sort_order) VALUES (?, ?, ?)', [
      'Business Analyst, Telkomsel CRMBE',
      'Authored DPP tokenization SRS, mapped 3+ enterprise telecom backend flows, and executed 500+ REST/SOAP API and security SIT cases across 20+ endpoints.',
      1,
    ]);
    await pool.query('INSERT INTO experience_roles (title, description, sort_order) VALUES (?, ?, ?)', [
      'Quality Assurance, By.U Mobile App',
      'Built functional test scenarios from Figma UI/UX designs, ran Android/iOS pre-production regression checks, and coordinated defect resolution in Zephyr for Jira.',
      2,
    ]);
  }

  // education_credentials
  const [credRows] = await pool.query('SELECT COUNT(*) AS count FROM education_credentials');
  if (credRows[0].count === 0) {
    const creds = [
      ['2023 to 2027 (Expected)', 'text-sky-blue-deep', 'border-l-sky-blue', 'BINUS University', 'B.Sc. Information Systems (Cloud Computing Track), GPA 3.83/4.00. Outstanding Student Award 2024 & 2026.', 1],
      ['2025', 'text-sage-deep', 'border-l-soft-sage', 'AWS Academy Credentials', '4 completed tracks: Cloud Architecting, Cloud Data Engineer, Cloud Machine Learning, Cloud Foundations.', 2],
      ['Certifications', 'text-muted-slate', 'border-l-butter-yellow', 'Additional Credentials', 'IBM Granite Code Generation & Optimization; Kaggle Intro to ML & AI Ethics.', 3],
    ];
    for (const cr of creds) {
      await pool.query(
        'INSERT INTO education_credentials (period, period_class, border_accent_class, title, description, sort_order) VALUES (?, ?, ?, ?, ?, ?)',
        cr,
      );
    }
  }

  // featured_competitions
  const [featRows] = await pool.query('SELECT COUNT(*) AS count FROM featured_competitions');
  if (featRows[0].count === 0) {
    const featured = [
      [
        'duolingo-thinkcell',
        'Product Growth & Monetization',
        'text-[#3F6693]',
        'Think-Cell Global Case Competition 2026 — Duolingo',
        'Diagnosed why bookings growth slowed from ~40% to 8% YoY despite 41% revenue CAGR and 84% retention (only ~9% of 140.6M MAUs paid; 73% felt unprepared to speak). Identified pop-culture immersion as a differentiated path to paid fluency.',
        JSON.stringify([
          'Into the Duoverse: Turning Daily Habits into Paid Value',
          'Growth diagnosis: 8% YoY bookings slowdown',
          'Pop-culture immersion path to paid fluency',
        ]),
        JSON.stringify([
          '/images/competitions/duolingo-1.jpg',
          '/images/competitions/duolingo-2.jpg',
          '/images/competitions/duolingo-3.jpg',
        ]),
        1,
      ],
      [
        'tnb-aura',
        'Venture Capital & Investment Thesis',
        'text-[#4A7568]',
        'TNB Aura Capital Ventures — Agentic-AI Cybersecurity',
        'Evaluated cloud-native, identity-first zero-trust opportunities in a $612.92B global market (Indonesia 20.79% CAGR). Mapped a 3-stage value chain and hyperscaler stakeholder matrix (AWS, Azure, GCP, NIST) showing midstream integration drives margins.',
        JSON.stringify([
          'Agentic-AI Hyperautomation Cybersecurity',
          'Industry overview: $612.92B global market',
          '3-stage value chain & hyperscaler stakeholder matrix',
        ]),
        JSON.stringify([
          '/images/competitions/tnb-aura-1.jpg',
          '/images/competitions/tnb-aura-2.png',
          '/images/competitions/tnb-aura-3.jpg',
        ]),
        2,
      ],
      [
        'fik-fair',
        'Strategic Pivot & Decision Modeling',
        'text-[#242A33]',
        "FIK FAIR UPN 'Veteran' Jakarta 2025 — VCC SaaS Pivot",
        'Scored Enterprise vs. SMB expansion for an ESG SaaS (18% churn; 1.29:1 LTV:CAC) using TOPSIS weighing NPV, payback, and technical scalability risk. Recommended the SMB pivot (78.1% score, Rp 73.19B NPV, 2.0-year payback).',
        JSON.stringify([
          'SCALE: ESG SaaS Transformation Strategy',
          'Background analysis: ESG software market & unit economics',
          'TOPSIS scoring & Severity-Occurrence risk matrix',
        ]),
        JSON.stringify([
          '/images/competitions/fikfair-1.jpg',
          '/images/competitions/fikfair-2.png',
          '/images/competitions/fikfair-3.png',
        ]),
        3,
      ],
    ];
    for (const f of featured) {
      await pool.query(
        'INSERT INTO featured_competitions (id, badge, accent_text_class, title, description, captions_json, slide_images_json, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        f,
      );
    }
  }

  // more_competitions
  const [moreRows] = await pool.query('SELECT COUNT(*) AS count FROM more_competitions');
  if (moreRows[0].count === 0) {
    const more = [
      [
        'asean-sbn',
        '2025',
        'ASEAN SBN (H2B Maritime Hydrogen)',
        'H2B: From Hydrogen to Business & Beyond (ADuHyDrogen Team)',
        0,
        '2025 · ASEAN SBN Regional Paper',
        JSON.stringify([
          { tag: 'Cover page', image: '/images/competitions/asean-h2b-1.jpg' },
          { tag: 'Chapter I · Industry Overview', image: '/images/competitions/asean-h2b-2.jpg' },
          { tag: 'Chapter II · FCEV Value Chain & Positioning', image: '/images/competitions/asean-h2b-3.jpg' },
        ]),
        1,
      ],
      [
        'zurich-ibcc',
        '2025',
        'Zurich IBCC ITB (Human Edge)',
        'Human Edge: The Power Beyond AI (AVA Consulting)',
        0,
        '2025 · Zurich IBCC ITB National Paper',
        JSON.stringify([
          { tag: 'Cover page', image: '/images/competitions/zurich-1.jpg' },
          { tag: 'Consumer Trends · Resilient Voyager Segment', image: '/images/competitions/zurich-2.jpg' },
          { tag: 'VRIO Analysis & Critical Gaps', image: '/images/competitions/zurich-3.jpg' },
        ]),
        2,
      ],
      [
        'rise-its',
        '2025',
        'RISE Business Case ITS x Telkomsel',
        'Enterprise ESG & Systems Integration across 20 siloed subsidiaries',
        0,
        '2025 · Semifinalist · RISE ITS x Telkomsel',
        JSON.stringify([
          { tag: 'Cover page', image: '/images/competitions/rise-1.jpg' },
          { tag: 'SWOT-TOWS (IFE-EFE) & Organizational Analysis', image: '/images/competitions/rise-2.png' },
        ]),
        3,
      ],
      [
        'luxrubber-180dc',
        '2025',
        '180DC ITS & UB x BP Consulting (LuxRubber)',
        'A Two-Track Strategy: Building the Future, Preserving the Core',
        0,
        '2025 · ★ 2nd Place · LuxRubber Turnaround',
        JSON.stringify([
          { tag: 'Cover slide', image: '/images/competitions/luxrubber-1.jpg' },
          { tag: 'SCQ & Issue Tree Analysis', image: '/images/competitions/luxrubber-2.jpg' },
          { tag: "Porter's Five Forces & TOWS Analysis", image: '/images/competitions/luxrubber-3.jpg' },
        ]),
        4,
      ],
      [
        'coolwater-180dc',
        '2025',
        '180DC UNJ x BP Consulting (Cool Water)',
        'Capturing the Eco-Conscious Generation: Cool Water Eco 400ml',
        1,
        '2025 · 180DC Cool Water Eco 400ml',
        JSON.stringify([
          { tag: 'Cover slide', image: '/images/competitions/coolwater-1.jpg' },
          { tag: 'Background Analysis', image: '/images/competitions/coolwater-2.jpg' },
          { tag: 'Issue Tree & Gap Finding', image: '/images/competitions/coolwater-3.jpg' },
        ]),
        5,
      ],
      [
        'unair-ot',
        '2025',
        'NBCC UNAIR x Orang Tua Group',
        'SMART Strategy: Membangun Keberlanjutan dari Warung hingga Pabrik',
        1,
        '2025 · NBCC UNAIR x Orang Tua Group',
        JSON.stringify([
          { tag: 'Cover slide', image: '/images/competitions/unair-ot-1.jpg' },
          { tag: 'Executive Summary · Bank Sampah Warung OT', image: '/images/competitions/unair-ot-2.jpg' },
          { tag: 'Background Analysis · Circular Scale', image: '/images/competitions/unair-ot-3.png' },
        ]),
        6,
      ],
      [
        'mandiri-bcc',
        '2024',
        'Mandiri BCC',
        'Bridging Entrepreneurial Empowerment and Sustainable Green Innovation',
        1,
        '2024 · Mandiri BCC Paper',
        JSON.stringify([
          { tag: 'Cover page', image: '/images/competitions/mandiri-1.jpg' },
          { tag: 'Appendix · Green Insight Prototype', image: '/images/competitions/mandiri-2.jpg' },
          { tag: 'PESTEL Analysis', image: '/images/competitions/mandiri-3.png' },
        ]),
        7,
      ],
    ];
    for (const m of more) {
      await pool.query(
        'INSERT INTO more_competitions (id, year, title, subtitle, extra, eyebrow, slides_json, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        m,
      );
    }
  }
}
