export const tickerText =
  "NITIN SINGH . FULL STACK DEVELOPER . REACT . NODE.JS . NEXT.JS . PYTHON . POSTGRESQL . AWS . DOCKER . AVAILABLE FOR WORK . ";

export const heroStats = [
  { value: "React + Next.js", label: "Frontend" },
  { value: "Node.js", label: "Backend" },
  { value: "Open", label: "To opportunities" },
];

export const aboutParagraphs = [
  "I'm Nitin Singh, a full stack developer focused on building fast, thoughtful web products that feel strong at every layer.",
  "I work across React, Next.js, Node.js, Python, APIs, and databases with the same goal each time: clean architecture, clear interfaces, and reliable delivery.",
  "From landing pages to dashboards and full product builds, I like turning messy ideas into production-ready systems that people actually enjoy using.",
];

export const aboutFacts = [
  { label: "Full Name", value: "Nitin Singh" },
  { label: "Role", value: "Full Stack Developer" },
  { label: "Location", value: "India" },
  { label: "Experience", value: "New" },
  { label: "Education", value: "BCA" },
  { label: "Status", value: "Open to Work", accent: true },
];

export const skillGroups = [
  {
    title: "Frontend",
    items: [
      { name: "React.js", level: 95 },
      { name: "Next.js", level: 92 },
      { name: "TypeScript", level: 85 },
      { name: "Tailwind CSS", level: 96 },
      { name: "Framer Motion", level: 72 },
      { name: "Three.js", level: 60 },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", level: 93 },
      { name: "Express.js", level: 92 },
      { name: "Python / Django", level: 80 },
      { name: "REST APIs", level: 96 },
      { name: "GraphQL", level: 70 },
      { name: "WebSockets", level: 78 },
    ],
  },
  {
    title: "Infra & DB",
    items: [
      { name: "PostgreSQL", level: 86 },
      { name: "MongoDB", level: 84 },
      { name: "Redis", level: 72 },
      { name: "AWS / Vercel", level: 80 },
      { name: "Docker", level: 74 },
      { name: "Git & CI/CD", level: 90 },
    ],
  },
];

export const featuredProjects = [
  {
    id: "01",
    title: "Talvix SaaS Platform",
    meta: "Full Stack . SaaS . 2026",
    description:
      "An AI resume builder and resume optimization platform with user authentication, and AI integration.",
    tech: ["Node.js", "Mongo DB", "AI", "Express", "React", "Tailwind CSS"],
    gradient: "from-slate-950 via-slate-900 to-blue-950",
    symbol: "01",
    href: "https://talvixai.vercel.app",
    dummy: false,
  },
  {
    id: "02",
    title: "Portfolio website",
    meta: "Portfolio . React . 2026",
    description: "A portfolio website for a front developer.",
    tech: ["React", "Node js", "Tailwind CSS"],
    gradient: "from-stone-950 via-amber-950 to-orange-950",
    symbol: "02",
    href: "https://isabella01.vercel.app",
    dummy: false,
  },
  {
    id: "03",
    title: "Learnova LMS",
    meta: "Full-Stack . TypeScript . 2026",
    description:
      "A full-stack Learning Management System with role-based access control for students and mentors, HTTP-only JWT cookie authentication, Redux Toolkit state management, and Cloudinary media uploads.",
    tech: [
      "React",
      "TypeScript",
      "Redux Toolkit",
      "Express",
      "MongoDB",
      "Tailwind CSS",
      "Cloudinary",
    ],
    gradient: "from-slate-950 via-indigo-950 to-violet-950",
    symbol: "03",
    href: "https://github.com/developerNitinsingh/LMS",
    dummy: false,
  },
];

export const projectFilters = [
  { key: "all", label: "All" },
  { key: "fullstack", label: "Full Stack" },
  { key: "frontend", label: "Frontend" },
] as const;

export const allProjects = [
  {
    title: "Talvix SaaS Platform",
    category: "fullstack",
    categoryLabel: "Full Stack",
    year: "2026",
    description:
      "An AI resume builder and resume optimization platform with user authentication, and AI integration.",
    tech: ["Node.js", "Mongo DB", "AI", "Express", "React", "Tailwind CSS"],
    gradient: "from-slate-950 via-slate-900 to-blue-950",
    accent: "fullstack",
    href: "https://talvixai.vercel.app",
    dummy: false,
  },
  {
    title: "Portfolio website",
    category: "frontend",
    categoryLabel: "Frontend",
    year: "2026",
    description: "A portfolio website for a front developer.",
    tech: ["React", "Node js", "Tailwind CSS"],
    gradient: "from-stone-950 via-amber-950 to-orange-950",
    accent: "frontend",
    href: "https://isabella01.vercel.app",
    dummy: false,
  },
  {
    title: "Learnova LMS",
    category: "fullstack",
    categoryLabel: "Full-Stack",
    year: "2026",
    description:
      "A full-stack Learning Management System with role-based access control for students and mentors, HTTP-only JWT cookie authentication, Redux Toolkit state management, and Cloudinary media uploads.",
    tech: [
      "React",
      "TypeScript",
      "Redux Toolkit",
      "Express",
      "MongoDB",
      "Tailwind CSS",
      "Cloudinary",
    ],
    gradient: "from-slate-950 via-indigo-950 to-violet-950",
    accent: "fullstack",
    href: "https://github.com/developerNitinsingh/LMS",
    dummy: false,
  },
] as const;

export const contactLinks = [
  {
    label: "Email",
    value: "nitinsinghpatel013@gmail.com",
    href: "mailto:nitinsinghpatel013@gmail.com",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/nitinsingh",
    href: "www.linkedin.com/in/nitin-singh-218795240",
  },
  {
    label: "GitHub",
    value: "github.com/developerNitinsingh",
    href: "https://github.com/developerNitinsingh",
  },
];
