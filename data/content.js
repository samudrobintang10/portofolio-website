export const profile = {
  name: "Bintang Samudro",
  email: "samudrobintang10@gmail.com",
  linkedin: "https://www.linkedin.com/in/bintang-samudro/",
  whatsapp: "https://wa.me/6282221737014",
  instagram: "https://www.instagram.com/bintang_samudro/",
};

export const roles = [
  "Web Developer",
  "System Analyst",
  "Payment Systems Engineer",
];

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About Me", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact Me", href: "#contact" },
];

export const stats = [
  { value: "4+", label: "years building software" },
  { value: "3.65", label: "GPA, Cum Laude at UI" },
  { value: "#3", label: "of 24 in bank bjb Management Trainee Program" },
  { value: "AWS", label: "Certified Cloud Practitioner" },
];

export const services = [
  {
    title: "Frontend Web Development",
    desc: "Fast, responsive websites and dashboards that look sharp on every screen.",
    points: [
      "Landing pages and company profiles",
      "Admin dashboards and internal tools",
      "React.js, Next.js, Tailwind CSS",
    ],
  },
  {
    title: "Full-Stack Web Apps",
    desc: "End-to-end applications, from the database to the screen your users see.",
    points: [
      "REST APIs with Express, Flask, FastAPI, Django",
      "PostgreSQL and Docker-based deployment",
      "Cloud storage and AWS services",
    ],
  },
  {
    title: "System & Business Analysis",
    desc: "Turn a rough idea into clear requirements your developers can build.",
    points: [
      "Requirement documents and process flows",
      "Wireframes in Figma, flow diagrams in Draw.io",
      "Manual QA and Definition of Done standards",
    ],
  },
];

export const workflow = [
  {
    title: "Live to code",
    desc: "Writing code is one of my passions, so your project gets real attention.",
  },
  {
    title: "Learning by doing",
    desc: "I learn fast by building. New tools are not a blocker.",
  },
  {
    title: "Any bugs? Hit it",
    desc: "Issues get found, reproduced, and fixed. I keep you updated while it happens.",
  },
];

export const about = {
  tagline:
    "Banking-grade engineering, now available for your project.",
  paragraphs: [
    "I'm an IT Switching Engineer working on payment systems for banking. I develop and enhance the switching application behind ATM, CRM, EDC, and Mobile Banking transactions, and integrate it with middleware and national payment networks. My daily work covers ISO 8583, HSM and key management, and troubleshooting live transactions, so I treat reliability and security as defaults.",
    "Before that, I ranked 3rd of 24 in a bank IT development program, where my team built an AI-powered corporate prospecting platform with React, Flask, FastAPI, and AWS. I've also worked as a system analyst in banking and software consulting, and as a front-end developer at a startup. That mix lets me take a project from requirements and design through code, testing, and delivery.",
    "Need a website, a web app, or someone to turn a rough idea into a clear spec? I'd like to hear about it.",
  ],
};

export const experiences = [
  {
    role: "IT Switching Engineer – Backend Development",
    company: "bank bjb",
    logo: "/images/logo-bank-bjb.webp",
    period: "Jul 2025 - Present",
    meta: "Full-time · Bandung, West Java · On-site",
    points: [
      "Developed and enhanced the Way4 switching application supporting approximately 1,700 ATM/CRM terminals, delivering 13 feature enhancements, including payment services for BFI Finance, BPJS, Sriwijaya Air, and Pegadaian Gold, as well as PIN input, cardless transactions, and receipt improvements.",
      "Implemented and maintained transaction integrations between Way4, middleware, and external switching networks (Rintis, Jalin, and Artajasa), supporting ATM, CRM, EDC, and Mobile Banking transactions with a transaction success rate above 98%.",
      "Resolved 38 operational tasks and technical issues through transaction monitoring, troubleshooting, and system improvements, including SafeNet-to-Thales HSM migration, CI/CD implementation, and ISO 8583 specification development.",
    ],
    highlights: [
      {
        title: "E-Channel features (ATM, CRM, EDC)",
        items: [
          "New payment menus and screens for BFI Finance, BPJS, Sriwijaya Air, and Pegadaian Gold.",
          "Redesigned the PIN entry screen and the bjb Cardless flow on ATM/CRM.",
          "New transaction receipt layout.",
          "Dynamic transaction fees, starting with online transfers.",
          "Fixed the ATM balance screen for very large balances.",
        ],
      },
      {
        title: "Network & integration",
        items: [
          "Updated the ISO 8583 specification for routing to the PRIMA network across all E-Channels.",
          "Opened a new Jalin route for EDC and Mobile Banking transfers.",
          "Integrated middleware for bill payment, purchase, and Mini Banking features.",
          "Wrote the ISO 8583 specification for Way4 to middleware transactions.",
          "Fixed decline-fee configuration for bjb cards used at other acquirers and on VISA.",
          "Prepared switcher simulators for routing tests.",
        ],
      },
      {
        title: "Security & operations",
        items: [
          "Migrated the HSM from SafeNet to Thales to improve E-Channel availability.",
          "Ran a key ceremony that brought 204 bjb BiSA! agent EDCs back online.",
          "Built a CI/CD pipeline to speed up development and versioning.",
          "Developed a Transaction Configuration Management System.",
          "On-duty monitoring during swing-over and the core banking migration.",
          "Built Way4 Transaction Monitoring on Elastic (see Projects).",
        ],
      },
    ],
  },
  {
    role: "Information Technology Development Program (ITDP)",
    company: "bank bjb",
    logo: "/images/logo-bank-bjb.webp",
    period: "Feb 2025 - Jul 2025",
    meta: "Apprenticeship · Bandung, West Java",
    points: [
      "Ranked 3rd out of 24 participants in bank bjb’s Management Trainee (MT) IT Program, achieving an outstanding final score of 92.56/100.",
      "Developed CIRS as a team, a corporate prospecting platform with AI-powered company analysis and rule-based bank bjb product recommendations, using React, Flask, FastAPI, and AWS services.",
    ],
  },
  {
    role: "Middle System Analyst",
    company: "PT Adi Data Informatika, outsourced to PT Bank Syariah Indonesia Tbk",
    logo: "/images/logo-adidata.png",
    clientLogo: { src: "/images/logo-bsi.webp", alt: "Bank Syariah Indonesia" },
    period: "Jul 2024 - Feb 2025",
    meta: "Contract · South Jakarta, Jakarta · On-site",
    points: [
      "Developed 15 Risk Registers for BYOND (Mobile Banking Superapps), overseeing Hasanah Card (credit card) and billing systems.",
      "Monitored key risk indicators for decision-making and ensured compliance with business and regulatory requirements.",
    ],
  },
  {
    role: "System Analyst",
    company: "Vesperia",
    logo: "/images/logo-vesperia.webp",
    period: "Mar 2023 - Jun 2024",
    meta: "Full-time · Tebet, South Jakarta · Hybrid",
    points: [
      "Defined and coordinated the execution of testing procedures, and developed test cases to serve the overall quality assurance process.",
      "Formulated application processes based on business flows using common application development best practices.",
      "Performed design, implementation, and upgrades of information systems to meet business and user needs.",
      "Conducted regular reviews of systems and generated reports on efficiencies and improvement areas.",
    ],
  },
  {
    role: "Front End Web Developer",
    company: "Teman Startup",
    logo: "/images/logo-teman-startup.jpg",
    period: "Jan 2022 - Feb 2023",
    meta: "Internship (Jan - Jul 2022), then Contract (Aug 2022 - Feb 2023)",
    points: [
      "Developed and implemented web applications using Next.js, React.js, HTML, and CSS.",
      "Worked closely with the Product Manager to create and iterate on the web application.",
      "Connected, implemented, and maintained data from back-end services, databases, and APIs.",
      "Troubleshot issues, recommended improvements, and added new features to projects.",
    ],
  },
  {
    role: "Teaching Assistant of Information System Analysis and Design",
    company: "University of Indonesia",
    logo: "/images/logo-universitas-indonesia.png",
    period: "Aug 2022 - Dec 2022",
    meta: "Part-time · Depok, West Java",
    points: [
      "Made a case study about booking accommodation on a B2C service.",
      "Recapped and graded report assignments for 21 students.",
      "Provided analysis and feedback on the flowchart diagrams in the reports.",
    ],
  },
];

export const certifications = [
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
    badge: "/images/logo-aws-cloud-practitioner.webp",
    issued: "Oct 2025",
    expires: "Oct 2028",
    credentialId: "bd46d16d209f435a84a5ec542809075b",
  },
];

export const projects = [
  {
    featured: true,
    title: "Way4 Transaction Monitoring",
    role: "Creator, bank bjb",
    period: "2026",
    desc: "Centralized, end-to-end monitoring and proactive alerting for every transaction that passes through bank bjb's Way4 switching system, built on Elastic.",
    problem: [
      "There was no single, end-to-end view of the transactions flowing through Way4.",
      "Errors such as RC 68 (timeout), RC 91 (issuer unavailable), and no-response were spotted late, often reported first by the switcher network.",
      "When a request reached Way4 but the middleware never replied, the team had little visibility or alerting.",
    ],
    solution: [
      "Elastic dashboard showing total transactions, success rate, customer decline rate, and system error rate in real time.",
      "Per-channel breakdown across ATM, EDC, IBFT, Jalin, Artajasa, Rintis, and other channels, with a column for each key response code.",
      "Error thresholds per channel with normal, warning, and danger states, so the team can react before customers notice.",
      "Response-code trend chart to spot spikes such as insufficient funds, invalid PIN, and timeouts at a glance.",
    ],
    tags: ["Elasticsearch", "Kibana", "Way4", "ISO 8583", "Monitoring"],
    visuals: [
      { key: "monitoringDashboard", label: "Dashboard" },
      { key: "monitoringArchitecture", label: "Architecture" },
    ],
  },
  {
    featured: true,
    title: "CIRS",
    role: "Team Developer, bank bjb ITDP",
    period: "2025",
    desc: "Corporate prospecting platform that finds potential business clients around each branch, analyzes them with AI, and recommends the right bank bjb products with a rule-based engine.",
    problem: [
      "Researching potential corporate clients was manual, one company at a time.",
      "There was no quick way to see which companies sit around a branch and which ones are already handled.",
      "Matching a company with the right bank product depended on each person's experience.",
    ],
    solution: [
      "Geomapping search that finds companies by keyword within a set radius of a branch, using the HERE API.",
      "One-click AI company analysis covering profile, workforce, financial estimates, and organization structure, using GPT-4.1, Gemini 2.0 Flash, and Tavily web search.",
      "Rule-based product recommendations, such as payroll, bank guarantee, virtual accounts, and DPLK pension, each with the reason it fits and its potential value.",
      "Serverless microservices on AWS Lambda behind API Gateway, with the AI service on auto-scaling EC2 across two availability zones.",
    ],
    tags: [
      "React",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "AWS Lambda",
      "API Gateway",
      "RDS PostgreSQL",
      "EC2 Auto Scaling",
      "GPT-4.1",
      "Gemini",
      "HERE API",
    ],
    visuals: [
      { key: "cirsApp", label: "Profiling" },
      { key: "cirsRecommendation", label: "Recommendations" },
      { key: "cirsArchitecture", label: "Architecture" },
    ],
  },
  {
    featured: true,
    title: "HRIS Mini Clinics",
    role: "Full-Stack Developer, freelance client",
    period: "2026 - Present",
    desc: "Human resources system for a multi-clinic healthcare group, covering employee documents, leave, and overtime in one place.",
    problem: [
      "Employee documents were scattered across clinics, so it was hard to know which ones were missing or about to expire.",
      "Leave and overtime requests were handled by hand, with approvals passed along manually.",
      "There was no clear record of who changed what, and when.",
    ],
    solution: [
      "Employee document archive with document types, a required-documents checklist, and expiry tracking (active, expiring soon, expired).",
      "Leave module with yearly entitlement that resets every 1 January, remaining balance, and request history.",
      "Overtime requests with workday and holiday rules, an option to swap overtime for time off per division, and multi-stage approval from supervisor to HR manager.",
      "Multi-clinic master data (clinics, divisions, units, national holidays), role-based access, and an access log for every sign-in and edit.",
      "React.js and Express.js on PostgreSQL, packaged with Docker, with cloud object storage for documents.",
    ],
    tags: ["React.js", "Express.js", "PostgreSQL", "Docker", "Object Storage", "RBAC"],
    visuals: [
      { key: "hrisDashboard", label: "Dashboard" },
      { key: "hrisEmployee", label: "Employee Profile" },
      { key: "hrisLeave", label: "Leave & Overtime" },
      { key: "hrisArchitecture", label: "Architecture" },
    ],
  },
  {
    featured: true,
    title: "LelangKu",
    role: "Personal Project, Flutter Web",
    period: "2026",
    link: "https://lelangku.netlify.app/",
    desc: "Web-based asset auction app where users browse property, vehicle, and electronics auctions, and admins manage the catalog from a dashboard.",
    problem: [
      "Auction listings for property, vehicles, and electronics are scattered, so comparing assets and schedules takes effort.",
      "Admins need a simple way to keep the catalog up to date without touching code.",
    ],
    solution: [
      "Asset auction web app built with Flutter and Dart (Material 3), running in the browser on any phone.",
      "Two roles, User and Admin, with a demo JWT login and sessions stored in the browser.",
      "Catalog with search and category filters, saved favorites, asset details with auction schedules, and auction registration.",
      "Admin dashboard with summary stats, search, filters, and full asset management, including a web-compatible photo upload form.",
      "Automated CI/CD deployment to Netlify. The live version runs in demo mode with sample data, and a Go REST API with PostgreSQL is designed as the production backend.",
    ],
    tags: ["Flutter", "Dart", "Material 3", "JWT", "Netlify CI/CD", "Go (planned API)"],
    visuals: [
      { key: "lelangkuScreens", label: "Screens" },
      { key: "lelangkuArchitecture", label: "Architecture" },
    ],
  },
];

export const skills = [
  {
    group: "Web & Backend",
    items: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Express.js",
      "Python",
      "Golang",
      "Flask",
      "FastAPI",
      "Django",
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Docker",
      "Flutter",
      "AWS",
    ],
  },
  {
    group: "Payments & Security",
    items: [
      "ISO 8583",
      "Way4",
      "EMV",
      "HSM & Key Management",
      "Payment Processing",
      "Middleware Integration",
      "Transaction Monitoring",
      "Elasticsearch & Kibana",
    ],
  },
  {
    group: "Analysis & Tools",
    items: [
      "System Analysis",
      "IT Project Management",
      "Manual QA",
      "Figma",
      "Draw.io",
      "Postman",
      "VS Code",
      "Kiro",
    ],
  },
];

export const education = {
  school: "University of Indonesia",
  logo: "/images/logo-universitas-indonesia.png",
  degree: "Bachelor of Computer Science (S.Kom), Information System",
  period: "Jun 2019 - Jul 2023",
  note: "GPA 3.65/4.00, Cum Laude. English: TOEFL ITP 563.",
};
