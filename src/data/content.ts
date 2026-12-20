/**
 * ALL TEXT OF THE SITE LIVES HERE.
 * Edit this file to change wording, links, videos or certifications.
 * Components only read from it.
 */

// ---------------------------------------------------------------------------
// Basics
// ---------------------------------------------------------------------------
export const profile = {
  name: "ELHAID Yousef",
  title: "Software Engineering Student · Full Stack Developer",
  typingAlt: "Full Stack Developer",
  email: "elhaidyousef@gmail.com",
  phone: "+212 696 21 09 74",
  location: "Mohammedia, Morocco",
  github: "https://github.com/ELHAIDYousef",
  linkedin: "https://www.linkedin.com/in/yousef-elhaid/",
};

/** YouTube video ids (Unlisted videos). Leave "" until the video is online. */
export const videos = {
  hyperdocTour: "", // 1-minute hyperdoc tour (hero)
  videoResume: "", // 1-minute video resume
  pitch: "", // 3-minute pitch
};

export const docs = {
  resume: "/docs/Yousef_ELHAID_Resume.pdf",
  resumeAts: "/docs/Yousef_ELHAID_Resume_ATS.pdf",
  coverLetter: "/docs/Yousef_ELHAID_Cover_Letter.pdf",
};

export const footer = {
  text: "Built with Next.js · Deployed on Vercel",
};

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------
export interface NavItem {
  name: string;
  href: string;
}

export const navMain: NavItem[] = [
  { name: "Job offer", href: "#job-offer" },
  { name: "Documents", href: "#documents" },
  { name: "Videos", href: "#videos" },
  { name: "LinkedIn", href: "#linkedin" },
];

/** Grouped under a "Portfolio" dropdown on desktop. */
export const navPortfolio: NavItem[] = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Certifications", href: "#certifications" },
];

export const navContact: NavItem = { name: "Contact", href: "#contact" };

// ---------------------------------------------------------------------------
// Hero
// ---------------------------------------------------------------------------
export const hero = {
  jobButton: "See the job offer",
  resumeButton: "Download resume",
  tourTitle: "Hyperdoc tour (1 minute)",
};

// ---------------------------------------------------------------------------
// Guide (hub)
// ---------------------------------------------------------------------------
export interface GuideCard {
  title: string;
  description: string;
  href: string;
  icon: "briefcase" | "file" | "video" | "linkedin" | "user" | "timeline" | "code" | "wrench";
}

export const guide = {
  title: "What's inside this hyperdoc",
  intro:
    "One website that links every part of my application. Pick a card to jump to that part.",
  cards: [
    { title: "Job offer", description: "The Ostorlab internship and how I match it.", href: "#job-offer", icon: "briefcase" },
    { title: "Documents", description: "ATS resume, human resume and cover letter.", href: "#documents", icon: "file" },
    { title: "Videos", description: "Video resume (1 min) and pitch (3 min).", href: "#videos", icon: "video" },
    { title: "LinkedIn", description: "My profile and the checklist I applied.", href: "#linkedin", icon: "linkedin" },
    { title: "About", description: "Who I am in a few lines.", href: "#about", icon: "user" },
    { title: "Experience", description: "Four internships and my education.", href: "#experience", icon: "timeline" },
    { title: "Projects", description: "Code I built, with GitHub links.", href: "#projects", icon: "code" },
    { title: "Skills", description: "Tools I use, plus my certifications.", href: "#skills", icon: "wrench" },
  ] as GuideCard[],
};

// ---------------------------------------------------------------------------
// Job offer
// ---------------------------------------------------------------------------
export const jobOffer = {
  title: "The Job Offer",
  company: "Ostorlab",
  role: "Software Engineering Intern",
  facts: ["Casablanca (on-site)", "6 months", "6,000 MAD net/month"],
  summary:
    "Ostorlab is a cybersecurity startup. Its Security Testing Automation Platform is used by more than 22,000 developers and security professionals in 80+ countries.",
  // Paraphrased from the real posting.
  tasksTitle: "Main tasks",
  tasks: [
    "Build new services and improve the ones behind Ostorlab's scanning pipelines.",
    "Take part in static and dynamic security analysis, with guidance.",
    "Keep APIs clean, fast and secure.",
    "Use AI-assisted coding to ship faster, and learn to review, test and secure the generated code.",
    "Join code reviews, debugging sessions and technical discussions.",
    "Learn how performance and scalability work in production.",
    "Help improve tooling and processes.",
    "Own small features with mentorship, then grow toward independent work.",
  ],
  requirementsTitle: "Requirements",
  requirements: [
    "Current student or recent graduate in Computer Science, Software Engineering or a related field.",
    "Familiar with at least one of Python, Java, JavaScript or C++.",
    "Basic understanding of data structures, algorithms and software design.",
    "Able to work independently and in a team.",
    "Good English communication.",
    "Available for a fixed 6-month internship, with a possible full-time role.",
  ],
  whyFit:
    "Why it fits me: real production code, security problems with real impact, and mentorship through code reviews.",
  postingLabel: "View the original posting",
  postingUrl: "https://www.linkedin.com/jobs/view/4478586171/",
  matchTitle: "How I match",
  matchHeaders: ["Offer", "My proof"],
  match: [
    {
      offer: "Develop services, scanning pipelines",
      proof: "Fraudly (7 microservices); OCP computer-vision pipeline over 45 cameras",
    },
    {
      offer: "Clean, performant, secure APIs",
      proof:
        "3LM security audit (IDOR, file uploads, input validation); JWT + roles at OCP; OAuth2 + Spring Security in CodeVault",
    },
    {
      offer: "Performance and scalability",
      proof: "Server-side pagination on 14 pages (3LM); round-robin processing of 45 cameras (OCP)",
    },
    {
      offer: "AI-assisted coding, then review/test the code",
      proof:
        "I build with Claude Code and OpenCode (DeepSeek and other LLM APIs) and review and test the generated code",
    },
    {
      offer: "Python, Java, JavaScript",
      proof: "FastAPI/Flask; Spring Boot + Oracle Java SE 17 certification; React/Angular",
    },
    {
      offer: "Data structures, algorithms, design",
      proof: "java-dsa, tdd-practice and design-patterns repos; microservices and layered architecture",
    },
    {
      offer: "Code reviews, teamwork",
      proof: "Team projects (Fraudly: 5 people); N7Geeks board",
    },
    {
      offer: "Good English",
      proof: "This hyperdoc, the videos, Cisco English for IT 2",
    },
  ],
};

// ---------------------------------------------------------------------------
// Documents
// ---------------------------------------------------------------------------
export const documents = {
  title: "Documents",
  note:
    "ATS version = plain one-column layout that applicant tracking systems read correctly; human version = designed layout for recruiters.",
  items: [
    {
      title: "ATS resume",
      description: "Plain one-column layout for applicant tracking systems.",
      href: docs.resumeAts,
      filename: "Yousef_ELHAID_Resume_ATS.pdf",
    },
    {
      title: "Human resume",
      description: "Designed layout for recruiters.",
      href: docs.resume,
      filename: "Yousef_ELHAID_Resume.pdf",
    },
    {
      title: "Cover letter",
      description: "Why I want this internship at Ostorlab.",
      href: docs.coverLetter,
      filename: "Yousef_ELHAID_Cover_Letter.pdf",
    },
  ],
};

// ---------------------------------------------------------------------------
// Videos
// ---------------------------------------------------------------------------
export const videosSection = {
  title: "Videos",
  items: [
    {
      key: "videoResume" as const,
      title: "Video resume (1 min)",
      description: "A one-minute introduction: who I am, what I built, what I look for.",
    },
    {
      key: "pitch" as const,
      title: "Pitch (3 min)",
      description: "A three-minute pitch: why I am a good fit for this internship.",
    },
  ],
  comingSoon: "Video coming soon",
};

// ---------------------------------------------------------------------------
// LinkedIn
// ---------------------------------------------------------------------------
export const linkedin = {
  title: "LinkedIn",
  headline: "Software Engineering Student · Full Stack Developer", // replace with your real headline
  linkLabel: "Open my LinkedIn profile",
  checklistTitle: "Checklist applied",
  /** Add your items here, one string each. */
  checklist: [] as string[],
  emptyChecklist: "Checklist coming soon.",
};

// ---------------------------------------------------------------------------
// About
// ---------------------------------------------------------------------------
export const about = {
  title: "About Me",
  text:
    "I'm a final-year software engineering student (GLSID) at ENSET Mohammedia. In four internships I built web services and REST APIs with Python, Java and JavaScript — from a computer-vision platform monitoring 45 cameras at OCP to a security audit of an HR platform at 3LM Solutions. I care about clean, secure and fast code, and I use AI-assisted coding (Claude Code, OpenCode) while reviewing and testing what it produces. I'm looking for a 6-month software engineering internship with a possible full-time role.",
  buttonLabel: "Download CV",
};

// ---------------------------------------------------------------------------
// Experience and education
// ---------------------------------------------------------------------------
export interface TimelineItem {
  title: string;
  org: string;
  date: string;
  description?: string;
  stack?: string[];
}

export const experienceSection = {
  title: "Experience",
  experienceLabel: "Experience",
  educationLabel: "Education",
};

export const experience: TimelineItem[] = [
  {
    title: "Fullstack Development Intern",
    org: "OCP Benguerir",
    date: "Jul.–Aug. 2026 (7 weeks)",
    description:
      "Computer-vision platform detecting water overflows in a phosphate washing plant: 45 cameras with round-robin processing, JWT auth and roles, event log, Telegram/email notifications, analytics dashboard, deployed on AWS.",
    stack: ["Python", "FastAPI", "React", "SQLite", "AWS EC2/S3"],
  },
  {
    title: "Fullstack Development Intern",
    org: "3LM Solutions",
    date: "Jun.–Jul. 2026 (6 weeks)",
    description:
      "Security audit and fixes (IDOR, file uploads, input validation), Supervisor role end to end, server-side pagination on 14 pages, reporting dashboard with PDF/Excel export, on a 3-module HR platform with AI candidate scoring.",
    stack: ["Python", "FastAPI", "React", "MySQL", "Groq AI"],
  },
  {
    title: "Fullstack Development Intern",
    org: "Imperial Technologies",
    date: "Jul.–Aug. 2025 (7 weeks)",
    description:
      "Real-time motion detection on camera feeds with audible alerts, timestamped captures, event log and scheduling dashboard.",
    stack: ["Python", "Flask", "OpenCV", "React", "Tailwind CSS"],
  },
  {
    title: "Fullstack Development Intern",
    org: "ITIC Solution",
    date: "Apr.–May 2023 (2 months)",
    description:
      "Stock and invoicing management app (products, customers, suppliers, orders, PDF invoices); backend API and database model from business requirements.",
    stack: ["Java", "Spring Boot", "Angular", "MySQL", "JasperReports"],
  },
];

export const education: TimelineItem[] = [
  {
    title: "Engineering Degree in Software Engineering and Distributed Computer Systems (GLSID)",
    org: "ENSET Mohammedia",
    date: "2024–2027",
  },
  {
    title: "University Diploma of Technology (DUT) in Computer Engineering",
    org: "EST Laâyoune",
    date: "2021–2023",
  },
  {
    title: "Baccalaureate in Science (Physics and Chemistry)",
    org: "Lycée Sidi Moussa - Sidi Moussa Elhamri, Taroudant",
    date: "2021",
    description: "Baccalaureate focused on physics and chemistry.",
  },
];

// ---------------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------------
export type ProjectTag = "Microservices" | "Full stack" | "Security" | "DevOps" | "Practice";
export type ProjectKind = "featured" | "lab" | "practice";

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  title: string;
  kind: ProjectKind;
  description: string;
  stack: string[];
  tags: ProjectTag[];
  links: ProjectLink[];
  image?: string;
  /** Short status, shown as a badge (e.g. "Work in progress"). */
  status?: string;
}

export const projectsSection = {
  title: "Projects",
  filters: ["All", "Microservices", "Full stack", "Security", "DevOps", "Practice"] as const,
  labsTitle: "Architecture & security labs",
  practiceTitle: "Practice",
  empty: "No project in this category.",
};

const GH = "https://github.com/ELHAIDYousef";

export const projects: Project[] = [
  // ---- Featured ----------------------------------------------------------
  {
    id: "fraudly",
    title: "Fraudly — Anti-Cheating LMS",
    kind: "featured",
    description:
      "Team project (5 students): 7 Spring Boot microservices, a FastAPI AI proctoring service and an Angular front end. JWT authentication at the gateway and Eureka service discovery. Defended in June 2026.",
    stack: ["Spring Boot", "FastAPI", "Angular", "Eureka", "JWT"],
    tags: ["Microservices", "Full stack"],
    links: [{ label: "GitHub", url: "https://github.com/Ilyasse-ben/fraudly-project" }],
  },
  {
    id: "codevault",
    title: "CodeVault — Snippet Manager",
    kind: "featured",
    description:
      "Save, organize, search and share code snippets. Spring Boot 3.5 with Spring Security, OAuth2 login (GitHub, Google) and JWT refresh-token rotation; React 18 front end; PostgreSQL and Docker. A microservices rebuild is in progress.",
    stack: ["Spring Boot", "Spring Security", "OAuth2", "React", "PostgreSQL", "Docker"],
    tags: ["Full stack", "Security"],
    links: [
      { label: "GitHub", url: `${GH}/codevault` },
      { label: "Microservices rebuild", url: `${GH}/codevault-ms` },
    ],
  },
  {
    id: "banking",
    title: "Distributed Banking System",
    kind: "featured",
    description:
      "Microservices banking app with Spring Cloud (Gateway, Eureka, Config, OpenFeign, Resilience4J), Keycloak, and an AI agent built with Spring AI and MCP.",
    stack: ["Spring Cloud", "Spring AI", "Keycloak", "PostgreSQL", "Angular"],
    tags: ["Microservices"],
    status: "Work in progress",
    links: [{ label: "GitHub", url: `${GH}/distributed-banking-system-spring-cloud-ai` }],
  },
  {
    id: "erp",
    title: "ERP System — DevOps Pipeline",
    kind: "featured",
    description:
      "Spring Boot backend with a full CI/CD pipeline: GitHub Actions builds and tests, a Docker image goes to a private Nexus, then deploys to AWS EC2 behind Nginx, with Prometheus and Grafana monitoring.",
    stack: ["Spring Boot", "GitHub Actions", "Docker", "Nexus", "Nginx", "Prometheus", "Grafana", "AWS"],
    tags: ["DevOps"],
    links: [{ label: "GitHub", url: `${GH}/erp-system` }],
  },
  {
    id: "luxemarket",
    title: "LuxeMarket — AI E-commerce",
    kind: "featured",
    description:
      "A Japandi-style online shop with built-in marketing analytics. React 19 and TypeScript front end, FastAPI back end, PostgreSQL, JWT authentication and Docker.",
    stack: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Docker"],
    tags: ["Full stack"],
    image: "/projects/project2.png",
    links: [{ label: "GitHub", url: `${GH}/luxe-market` }],
  },
  {
    id: "motion",
    title: "Motion Detection System",
    kind: "featured",
    description:
      "Built during my Imperial Technologies internship. OpenCV detects motion in real time, saves snapshots and plays audible alerts. A React dashboard on a Flask API handles schedules, notifications, log filters and export.",
    stack: ["Python", "Flask", "OpenCV", "React"],
    tags: ["Full stack"],
    links: [{ label: "GitHub", url: `${GH}/mouvement_detection` }],
  },
  {
    id: "clubs",
    title: "Student Clubs Platform",
    kind: "featured",
    description:
      "A web platform that centralizes student clubs, events, announcements and room or material reservations in a university.",
    stack: ["Laravel", "PHP", "React", "MySQL"],
    tags: ["Full stack"],
    image: "/projects/project1.png",
    links: [{ label: "GitHub", url: `${GH}/gestion_clubs` }],
  },
  {
    id: "stock",
    title: "Stock & Invoicing Management",
    kind: "featured",
    description:
      "Built during my ITIC internship. Spring Boot REST API with JWT security and PDF invoices from JasperReports, plus an Angular dashboard with charts for products, clients, suppliers and orders.",
    stack: ["Spring Boot", "Angular", "MySQL", "JasperReports", "JWT"],
    tags: ["Full stack"],
    image: "/projects/project3.png",
    links: [
      { label: "Backend", url: `${GH}/pfe-gestion-stock-backend` },
      { label: "Frontend", url: `${GH}/pfe-gestion-stock-frontend` },
    ],
  },

  // ---- Architecture & security labs -------------------------------------
  {
    id: "keycloak-lab",
    title: "Spring + Angular + Keycloak (OAuth2 / OIDC)",
    kind: "lab",
    description:
      "Secures a Spring and Angular microservice setup with Keycloak: Authorization Code + PKCE login, bearer tokens, and services that check JWTs through JWKS.",
    stack: ["Keycloak", "OAuth2", "OIDC", "Spring Boot", "Angular"],
    tags: ["Security", "Microservices"],
    links: [{ label: "GitHub", url: `${GH}/spring-angular-keycloak-oauth2-oidc` }],
  },
  {
    id: "kafka-lab",
    title: "Event-driven with Kafka",
    kind: "lab",
    description:
      "Producer, consumer and supplier with Spring Cloud Stream, plus real-time page-visit analytics with Kafka Streams.",
    stack: ["Kafka", "Spring Cloud Stream", "Docker"],
    tags: ["Microservices"],
    links: [{ label: "GitHub", url: `${GH}/event-driven-kafka-spring-cloud-stream` }],
  },
  {
    id: "cqrs-lab",
    title: "CQRS & Event Sourcing (Axon)",
    kind: "lab",
    description:
      "Bank accounts with separate write and read sides; every change is stored as an event.",
    stack: ["Axon", "Spring Boot", "CQRS"],
    tags: ["Microservices"],
    links: [{ label: "GitHub", url: `${GH}/cqrs-event-sourcing-axon` }],
  },
  {
    id: "ecom-lab",
    title: "E-commerce Microservices",
    kind: "lab",
    description:
      "Customer, inventory and billing services behind an API gateway with Eureka and a config server; an Angular client; billing combines data from the other services.",
    stack: ["Spring Boot", "Eureka", "OpenFeign", "Angular"],
    tags: ["Microservices", "Full stack"],
    links: [{ label: "GitHub", url: `${GH}/ecom-ms-app` }],
  },
  {
    id: "ebanking-lab",
    title: "E-Banking (API + Angular)",
    kind: "lab",
    description:
      "Digital banking REST API with Spring Security JWT and a Spring AI chatbot (also on Telegram), and an Angular 19 app with dashboard charts and AI chat.",
    stack: ["Spring Boot", "Spring AI", "JWT", "Angular", "MySQL"],
    tags: ["Full stack", "Security"],
    links: [
      { label: "Backend", url: `${GH}/ebanking-backend` },
      { label: "Frontend", url: `${GH}/ebanking-frontend` },
    ],
  },

  // ---- Practice ----------------------------------------------------------
  {
    id: "java-dsa",
    title: "java-dsa",
    kind: "practice",
    description: "Data structures and algorithms practice in Java.",
    stack: ["Java"],
    tags: ["Practice"],
    links: [{ label: "GitHub", url: `${GH}/java-dsa` }],
  },
  {
    id: "tdd-practice",
    title: "tdd-practice",
    kind: "practice",
    description: "Test-driven development practice.",
    stack: ["Java"],
    tags: ["Practice"],
    links: [{ label: "GitHub", url: `${GH}/tdd-practice` }],
  },
  {
    id: "design-patterns",
    title: "Design patterns",
    kind: "practice",
    description:
      "Design-pattern exercises from my ENSET courses (Strategy, Observer, Decorator, Adapter and more).",
    stack: ["Java"],
    tags: ["Practice"],
    links: [{ label: "GitHub", url: `${GH}?tab=repositories&q=pattern` }],
  },
];

// ---------------------------------------------------------------------------
// Skills
// ---------------------------------------------------------------------------
export interface Skill {
  name: string;
  /** Optional icon file. Without it, a text badge is shown. Linux paths are case-sensitive. */
  icon?: string;
}

export interface SkillGroup {
  title: string;
  skills: Skill[];
}

const ICON = "/images/icon";

export const skillsSection = { title: "Technical Skills" };

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    skills: [
      { name: "Java", icon: `${ICON}/java.png` },
      { name: "Python", icon: `${ICON}/python.png` },
      { name: "JavaScript", icon: `${ICON}/javascript.png` },
      { name: "TypeScript" },
      { name: "PHP", icon: `${ICON}/php.png` },
      { name: "C/C++", icon: `${ICON}/cpp.png` },
    ],
  },
  {
    title: "Backend & Services",
    skills: [
      { name: "Spring Boot", icon: `${ICON}/spring.png` },
      { name: "Spring Cloud" },
      { name: "Spring AI" },
      { name: "FastAPI" },
      { name: "Flask" },
      { name: "Laravel", icon: `${ICON}/laravel.png` },
      { name: "Kafka" },
      { name: "JUnit" },
    ],
  },
  {
    title: "Security",
    skills: [{ name: "JWT/OAuth2" }, { name: "Keycloak" }, { name: "Spring Security" }],
  },
  {
    title: "Frontend",
    skills: [
      { name: "React", icon: `${ICON}/react.png` },
      { name: "Angular", icon: `${ICON}/Angular.png` },
      { name: "Next.js" },
      { name: "Tailwind CSS" },
      { name: "HTML", icon: `${ICON}/html.png` },
      { name: "CSS", icon: `${ICON}/css.png` },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "SQL", icon: `${ICON}/sql.png` },
      { name: "PostgreSQL" },
      { name: "MySQL" },
      { name: "SQLite" },
      { name: "MongoDB", icon: `${ICON}/MongoDB.png` },
    ],
  },
  {
    title: "DevOps & Cloud",
    skills: [
      { name: "Docker", icon: `${ICON}/Docker.png` },
      { name: "AWS", icon: `${ICON}/AWS.png` },
      { name: "Linux", icon: `${ICON}/Linux.png` },
      { name: "Git", icon: `${ICON}/Git.png` },
      { name: "GitHub Actions" },
      { name: "Nginx" },
    ],
  },
  {
    title: "AI-assisted coding",
    skills: [{ name: "Claude Code" }, { name: "OpenCode" }],
  },
];

/** Icon file for a technology name (used by project placeholders). */
const iconByName = new Map<string, string>();
for (const group of skillGroups) {
  for (const skill of group.skills) {
    if (skill.icon) iconByName.set(skill.name.toLowerCase(), skill.icon);
  }
}
export function iconFor(name: string): string | undefined {
  return iconByName.get(name.toLowerCase());
}

// ---------------------------------------------------------------------------
// Certifications
// ---------------------------------------------------------------------------
export interface Certification {
  title: string;
  issuer: string;
  date?: string;
  link: string;
}

export const certificationsSection = {
  title: "Certifications",
  linkLabel: "View badge",
};

export const certifications: Certification[] = [
  {
    title: "Oracle Certified Professional: Java SE 17 Developer",
    issuer: "Oracle",
    date: "May 2026",
    link: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=CB5AD006DD543E2302F5EBC07CFB229BC0C05F47EAC60EBE29EF6659182E6F97",
  },
  {
    title: "Oracle Cloud Infrastructure 2025 Certified Foundations Associate",
    issuer: "Oracle",
    date: "Oct. 2025",
    link: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=5102CAA8C0886208AA4AE7F14E5AADF0FAC1140676B12EE12B719CED1743263B",
  },
  {
    title: "AWS Academy Graduate — Cloud Foundations",
    issuer: "AWS",
    link: "https://www.credly.com/badges/bf9d4771-e488-4cff-aee5-ed296c976991/linked_in_profile",
  },
  {
    title: "AWS Academy Graduate — Cloud Security Foundations",
    issuer: "AWS",
    link: "https://www.credly.com/badges/ef987ccb-ec90-4054-bd0d-5660773c9540/linked_in_profile",
  },
  {
    title: "CCNA: Introduction to Networks",
    issuer: "Cisco",
    link: "https://www.credly.com/badges/66d5d85d-3547-48ba-b2e5-ff5a712a5390/linked_in_profile",
  },
  {
    title: "Linux Essentials",
    issuer: "Cisco",
    link: "https://www.credly.com/badges/5771c955-701c-4312-9d12-309edcc48a2f/linked_in_profile",
  },
  {
    title: "Linux Unhatched",
    issuer: "Cisco",
    link: "https://www.credly.com/badges/6674fd5a-fd07-4308-bd0a-82e7fc84399f/linked_in_profile",
  },
  {
    title: "Python Essentials 1",
    issuer: "Cisco / OpenEDG",
    link: "https://www.credly.com/badges/21986b08-462e-455b-8ab8-513a61ae5fc1/linked_in_profile",
  },
  {
    title: "Python Essentials 2",
    issuer: "Cisco / OpenEDG",
    link: "https://www.credly.com/badges/6df12e2b-a4b8-4337-9fe7-14e2eb5b5f5a/linked_in_profile",
  },
  {
    title: "English for IT 2",
    issuer: "Cisco / OpenEDG",
    link: "https://www.credly.com/badges/8d3c4e2d-0a9e-4201-8720-0821e5a2bfe6/linked_in_profile",
  },
  {
    // TODO: confirm the exact MongoDB certificate name.
    title: "MongoDB certificate (name to confirm)",
    issuer: "MongoDB",
    link: "https://learn.mongodb.com/c/DZgHW17LQLOkrfh3lNSzyw",
  },
];

// ---------------------------------------------------------------------------
// Contact
// ---------------------------------------------------------------------------
export const contact = {
  title: "Get In Touch",
  intro:
    "I'm looking for a 6-month software engineering internship. Write to me about the offer, a project, or just to say hi.",
  emailLabel: "Email",
  phoneLabel: "Phone",
  locationLabel: "Location",
  connectLabel: "Connect with me",
  submitLabel: "Send Message",
};
