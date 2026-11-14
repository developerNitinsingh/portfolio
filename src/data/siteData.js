export const tickerText =
    "NITIN SINGH . FULL STACK DEVELOPER . REACT . NODE.JS . NEXT.JS . PYTHON . POSTGRESQL . AWS . DOCKER . AVAILABLE FOR WORK . ";

export const heroStats = [
    { value: "NODE JS", label: "" },
    { value: "REACT JS", label: "" },
    { value: "3", label: "Projects shipped" },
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
        href: "/projects",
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
        href: "/projects",
        dummy: false,
    },
    {
        id: "03",
        title: "Analytics Board",
        meta: "Dashboard . Python . 2023",
        description:
            "A metrics dashboard for decision-making with live charts, reporting, exports, and performance-first backend design.",
        tech: ["React", "Django", "Redis"],
        gradient: "from-slate-950 via-indigo-950 to-blue-950",
        symbol: "03",
        href: "/projects",
        dummy: true,
    },
];

export const projectFilters = [
    { key: "all", label: "All" },
    { key: "fullstack", label: "Full Stack" },
    { key: "frontend", label: "Frontend" },
    { key: "backend", label: "Backend" },
    { key: "mobile", label: "Mobile" },
];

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
        title: "Analytics Board",
        category: "fullstack",
        categoryLabel: "Full Stack",
        year: "2023",
        description:
            "A KPI dashboard with reports, visualization layers, caching, and backend performance tuning.",
        tech: ["React", "Django", "Redis", "Chart.js"],
        gradient: "from-slate-950 via-indigo-950 to-blue-950",
        accent: "fullstack",
        href: "#",
        dummy: true,
    },
    {
        title: "DesignKit UI",
        category: "frontend",
        categoryLabel: "Frontend",
        year: "2024",
        description:
            "A reusable design system with accessible patterns, variants, and polished product documentation.",
        tech: ["React", "TypeScript", "Storybook"],
        gradient: "from-emerald-950 via-lime-950 to-zinc-950",
        accent: "frontend",
        href: "#",
        dummy: true,
    },
    {
        title: "Portfolio Motion",
        category: "frontend",
        categoryLabel: "Frontend",
        year: "2023",
        description:
            "An immersive marketing site with layered motion, storytelling sections, and responsive polish.",
        tech: ["Vite", "GSAP", "CSS"],
        gradient: "from-yellow-950 via-stone-900 to-zinc-950",
        accent: "frontend",
        href: "#",
        dummy: true,
    },
    {
        title: "API Forge",
        category: "backend",
        categoryLabel: "Backend",
        year: "2024",
        description:
            "A service-oriented backend for auth, metrics, queues, and webhook automation.",
        tech: ["Node.js", "PostgreSQL", "JWT", "Queues"],
        gradient: "from-fuchsia-950 via-zinc-950 to-purple-950",
        accent: "backend",
        href: "#",
        dummy: true,
    },
    {
        title: "FitTrack Mobile",
        category: "mobile",
        categoryLabel: "Mobile",
        year: "2023",
        description:
            "A cross-platform fitness app with reminders, plans, progress tracking, and lightweight analytics.",
        tech: ["React Native", "Firebase", "Expo"],
        gradient: "from-cyan-950 via-slate-950 to-teal-950",
        accent: "mobile",
        href: "#",
        dummy: true,
    },
    {
        title: "Ops Console",
        category: "backend",
        categoryLabel: "Backend",
        year: "2022",
        description:
            "An internal operations console for workflows, reporting, permissions, and audit visibility.",
        tech: ["Express", "MongoDB", "RBAC"],
        gradient: "from-zinc-950 via-neutral-900 to-stone-950",
        accent: "backend",
        href: "#",
        dummy: true,
    },
];

export const contactLinks = [
    {
        label: "Email",
        value: "nitinsinghpatel013@gmail.com",
        href: "mailto:nitinsinghpatel013@gmail.com",
    },
    {
        label: "LinkedIn",
        value: "linkedin.com/in/nitinsingh",
        href: "https://linkedin.com/in/nitinsingh",
    },
    {
        label: "GitHub",
        value: "github.com/developerNitinsingh",
        href: "https://github.com/developerNitinsingh",
    },
];

export const emailConfig = {
    publicKey: import.meta.env.VITE_PUBLIC_KEY,
    serviceId: import.meta.env.VITE_SERVICE_ID,
    templateId: import.meta.env.VITE_TEMPLATE_ID,
};
