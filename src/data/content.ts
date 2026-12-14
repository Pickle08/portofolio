/**
 * ────────────────────────────────────────────────────────────────
 *  SEMUA KONTEN WEBSITE ADA DI FILE INI.
 *  Ganti teks/angka/link di bawah dengan data kamu sendiri.
 * ────────────────────────────────────────────────────────────────
 */

export type LinkItem = {
    label: string;
    href: string;
    external?: boolean;
};

export type Project = {
    slug: string;
    title: string;
    tagline: string;
    badges: string[];
    description: string;
    problem: string;
    role: string;
    result: string;
    stack: string[];
    links: LinkItem[];
    initials: string;
    accent: string;
    category?: string;
    year?: string;
    award?: string;
    featured?: boolean;
};

export type ExperienceItem = {
    year: string;
    role: string;
    company: string;
    period: string;
    summary: string;
    bullets: string[];
    stack: string[];
};

export type Certification = {
    title: string;
    issuer: string;
    year: string;
    category: string;
    mark?: string;
    featured?: boolean;
    href?: string;
};

export type Affiliation = {
    name: string;
    role: string;
    description: string;
    href?: string;
    initials: string;
};

export type Hackathon = {
    name: string;
    result: string;
    org: string;
    year: string;
};

/* ── Hackathons ────────────────────────────────────────────────── */
// Add real entries here to re-enable the hackathon stat and modal.
export const hackathons: Hackathon[] = [];

/* ── Hero stats ─────────────────────────────────────────────────── */
export const stats = [
    { value: "3+ yrs", label: "shipping", modal: "community" as const },
    { value: "10+", label: "projects built", href: "/projects" },
];

/* ── Projects ──────────────────────────────────────────────────── */
export const projects: Project[] = [
    {
        slug: "codex-project",
        title: "Codex Project",
        tagline: "A digital home for the Codex Project.",
        badges: ["Next.js", "Responsive"],
        description:
            "A fast, responsive site for the Codex Project — clear navigation, a modern visual language, and content that is easy to keep up to date.",
        problem:
            "The project needed a single online home that could present its work clearly on every screen size.",
        role: "Information architecture, interface design, and front-end build.",
        result: "A lightweight site that is quick to load and simple to maintain.",
        stack: ["Next.js", "TypeScript", "Tailwind CSS"],
        links: [
            {
                label: "Live",
                href: "https://codexproject.id/",
                external: true,
            },
        ],
        initials: "CX",
        accent: "from-violet-500 to-indigo-600",
        category: "Website",
        year: "2026",
        featured: true,
    },
    {
        slug: "bayti-stock",
        title: "Bayti Stock",
        tagline: "Inventory tracking for an adventure rental business.",
        badges: ["Web App", "Dashboard"],
        description:
            "A stock and inventory dashboard for Bayti Adventure, built to keep gear availability, incoming items, and daily movement in one place.",
        problem:
            "Tracking rental gear and stock in spreadsheets was slow and easy to get wrong.",
        role: "Product thinking, dashboard design, and front-end implementation.",
        result: "A clearer operational view of what is available, running low, or on the move.",
        stack: ["Next.js", "TypeScript", "Tailwind CSS"],
        links: [
            {
                label: "Live",
                href: "https://stock.baytiadventure.com/",
                external: true,
            },
        ],
        initials: "BS",
        accent: "from-emerald-500 to-teal-600",
        category: "Web App",
        year: "2026",
        featured: true,
    },
    {
        slug: "company-profile",
        title: "Company Profile",
        tagline: "A clean corporate site built to earn trust.",
        badges: ["Next.js", "Responsive"],
        description:
            "A company profile site that introduces the business, its services, and contact details with a simple, confident layout.",
        problem:
            "The company needed a modern web presence that works as well on a phone as on a desktop.",
        role: "Layout design, responsive implementation, and content structure.",
        result: "A straightforward profile site that makes services and contact information easy to find.",
        stack: ["Next.js", "TypeScript", "Tailwind CSS"],
        links: [
            {
                label: "Live",
                href: "https://company-profile-website-plum.vercel.app/",
                external: true,
            },
        ],
        initials: "CP",
        accent: "from-sky-500 to-blue-600",
        category: "Website",
        year: "2025",
        featured: true,
    },
    {
        slug: "structura",
        title: "Structura",
        tagline: "An editorial portfolio for an architecture practice.",
        badges: ["Next.js", "Portfolio"],
        description:
            "A visual portfolio that lets architecture work lead, with generous spacing and a calm, editorial layout.",
        problem:
            "Architectural work needs room to breathe online without the interface getting in the way.",
        role: "Visual direction, responsive layout, and front-end build.",
        result: "A quiet portfolio that keeps the focus on the projects themselves.",
        stack: ["Next.js", "TypeScript", "Tailwind CSS"],
        links: [
            {
                label: "Live",
                href: "https://structura-pi.vercel.app/",
                external: true,
            },
        ],
        initials: "ST",
        accent: "from-stone-500 to-stone-700",
        category: "Portfolio",
        year: "2025",
    },
    {
        slug: "isha",
        title: "Isha",
        tagline: "A minimal personal site with a soft, editorial feel.",
        badges: ["Next.js", "Personal"],
        description:
            "A small personal website that pairs clean typography with a restrained palette and simple navigation.",
        problem:
            "A personal brand needed a compact site that felt considered rather than crowded.",
        role: "Design, front-end development, and responsive polish.",
        result: "A light personal site that loads quickly and reads well on any screen.",
        stack: ["Next.js", "TypeScript", "Tailwind CSS"],
        links: [
            {
                label: "Live",
                href: "https://isha-murex.vercel.app/",
                external: true,
            },
        ],
        initials: "IS",
        accent: "from-rose-400 to-pink-600",
        category: "Personal",
        year: "2025",
    },
    {
        slug: "ovenly",
        title: "Ovenly",
        tagline: "A warm web presence for a bakery brand.",
        badges: ["Next.js", "Brand"],
        description:
            "A brand-led site for Ovenly, using warm tones, product-first sections, and a simple path to get in touch.",
        problem:
            "The brand needed an online presence that matched the warmth of its products.",
        role: "Art direction, page design, and front-end implementation.",
        result: "A welcoming site that keeps the product and the brand front and center.",
        stack: ["Next.js", "TypeScript", "Tailwind CSS"],
        links: [],
        initials: "OV",
        accent: "from-amber-500 to-orange-600",
        category: "Website",
        year: "2025",
    },
    {
        slug: "renewable-energy",
        title: "Renewable Energy",
        tagline: "A company profile for a cleaner-energy business.",
        badges: ["Next.js", "Company Profile"],
        description:
            "A profile site for a renewable energy company, explaining services and impact through clear sections and a green visual system.",
        problem:
            "Complex services needed to be explained simply to prospective clients.",
        role: "Content structure, interface design, and responsive build.",
        result: "An approachable site that makes the company's offering easy to understand.",
        stack: ["Next.js", "TypeScript", "Tailwind CSS"],
        links: [
            {
                label: "Live",
                href: "https://renewble-energy-cp.vercel.app/",
                external: true,
            },
        ],
        initials: "RE",
        accent: "from-lime-500 to-emerald-600",
        category: "Website",
        year: "2025",
    },
    {
        slug: "csv-data-tool",
        title: "CSV Data Tool",
        tagline: "Inspect and shape CSV data right in the browser.",
        badges: ["Tool", "Data"],
        description:
            "A browser-based utility for loading CSV files, checking their structure, and preparing them for the next step without opening a spreadsheet.",
        problem:
            "Quick CSV checks usually mean opening a heavy spreadsheet app for a tiny task.",
        role: "Interaction design and front-end engineering.",
        result: "A small, focused tool that keeps common CSV work in the browser.",
        stack: ["Next.js", "TypeScript", "Tailwind CSS"],
        links: [
            {
                label: "Live",
                href: "https://csv-data-tool-ktf8.vercel.app/",
                external: true,
            },
        ],
        initials: "CS",
        accent: "from-cyan-500 to-sky-600",
        category: "Tool",
        year: "2025",
    },
];

/* ── Experience ────────────────────────────────────────────────── */
export const experience: ExperienceItem[] = [
    {
        year: "2026",
        role: "Full-Stack Developer",
        company: "Codex.Project · Indonesia",
        period: "Jun 2026 — Present",
        summary:
            "Started on the front end and moved into a full-stack role in the same year, building and shipping end-to-end web apps.",
        bullets: [
            "Build and ship full-stack features with Next.js, TypeScript, and PostgreSQL.",
            "Work directly with clients to turn rough ideas into well-scoped, testable features.",
            "Handle deployments and performance checks, and troubleshoot the occasional late-night bug.",
        ],
        stack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    },
    {
        year: "2026",
        role: "Front-End Web Developer",
        company: "Codex.Project · Indonesia",
        period: "Feb 2026 — Jun 2026",
        summary:
            "Maintained and extended internal web tools used by the operations team every day.",
        bullets: [
            "Built reusable UI components and improved the existing design system.",
            "Reduced page load times by removing unnecessary dependencies.",
            "Collaborated with designers and non-technical stakeholders.",
        ],
        stack: ["React", "Laravel", "MySQL"],
    },
    {
        year: "2025",
        role: "IT Support & Developer",
        company:
            "Dinas Pemberdayaan Perempuan, Perlindungan Anak, dan Keluarga Berencana (PPPAKB) · Indonesia",
        period: "2025",
        summary:
            "Supported day-to-day IT operations while automating repetitive tasks with small scripts.",
        bullets: [
            "Developed and maintained the DISKA website and its internal system to support operations.",
            "Documented internal workflows and trained new team members.",
        ],
        stack: ["HTML", "SQL", "JavaScript", "PHP", "Laravel"],
    },
    {
        year: "2024",
        role: "Administrative Assistant",
        company: "PT Sertifikasi Instalasi Prima (SIP) · Indonesia",
        period: "2024 — 2025",
        summary:
            "Handled administrative operations for a certification company, keeping records accurate and reports on schedule.",
        bullets: [
            "Managed administrative tasks, including data entry, documentation, and reporting.",
            "Maintained accurate records and supported daily operations.",
        ],
        stack: ["Excel", "Word", "PowerPoint", "Google Workspace"],
    },
];

/* ── Stack ─────────────────────────────────────────────────────── */
export const stack = [
    {
        group: "Frontend",
        items: [
            "TypeScript",
            "React",
            "Next.js",
            "Tailwind CSS",
            "HTML",
            "CSS",
        ],
    },
    {
        group: "Backend",
        items: ["Node.js", "Express", "PHP", "Laravel", "PostgreSQL", "MySQL"],
    },
    {
        group: "Tools & Infra",
        items: ["Git", "GitHub", "Docker", "Vercel", "Linux", "Figma"],
    },
    {
        group: "Currently learning",
        items: [
            "Generative AI",
            "Vector databases",
            "Python",
            "Cloud architecture",
        ],
    },
];

/* ── Certifications ────────────────────────────────────────────── */
export const certifications: Certification[] = [
    {
        title: "Full-Stack Web Development",
        issuer: "",
        year: "2026",
        category: "Engineering",
        mark: "FS",
        featured: true,
    },
    {
        title: "Cloud Fundamentals",
        issuer: "",
        year: "2025",
        category: "Cloud & DevOps",
        mark: "CF",
        featured: true,
    },
    {
        title: "Generative AI Fundamentals",
        issuer: "",
        year: "2026",
        category: "AI",
        mark: "AI",
        featured: true,
    },
    {
        title: "JavaScript Algorithms & Data Structures",
        issuer: "",
        year: "2025",
        category: "Engineering",
        mark: "JS",
    },
    {
        title: "Responsive Web Design",
        issuer: "",
        year: "2024",
        category: "Engineering",
        mark: "RW",
    },
    {
        title: "SQL & Database Design",
        issuer: "",
        year: "2024",
        category: "Data",
        mark: "SQ",
    },
];

/* ── Affiliations ──────────────────────────────────────────────── */
export const affiliations: Affiliation[] = [
    {
        name: "Open Source",
        role: "Feel free to check my repo",
        description:
            "Small fixes, documentation, and issue triage in projects I use every day.",
        href: "https://github.com/Pickle08",
        initials: "OS",
    },
    {
        name: "Codex.Project",
        role: "Freelancer",
        description:
            "Joining meetups, sharing notes, and learning from people building in public.",
        initials: "DC",
    },
    {
        name: "University Muhammadiyah Jember",
        role: "Alumni",
        description:
            "Where I started with programming, databases, and the habit of figuring things out.",
        initials: "UN",
    },
];

/* ── Community ─────────────────────────────────────────────────── */
export const community = {
    description: "Where I share what I build, and the people I build with.",
    channels: [
        {
            label: "GitHub",
            handle: "@Pickle08",
            href: "https://github.com/Pickle08",
        },
        {
            label: "LinkedIn",
            handle: "Ardhi Darmawan",
            href: "https://www.linkedin.com/in/ardhi-darmawan-3418ba378/",
        },
        {
            label: "Instagram",
            handle: "@ardhi_a.d",
            href: "https://www.instagram.com/ardhi_a.d/",
        },
    ],
    founded: {
        label: "Building in public",
        title: "The build log",
        subtitle: "Notes and updates on GitHub",
        href: "https://github.com/Pickle08",
    },
};

/* ── Collabs / consulting copy ───────────────────────────────── */
export const collabs = {
    title: "Collabs",
    intro: "I like working with people who care about the details. If you are building something on the web, here is what a collaboration usually looks like.",
    points: [
        {
            title: "Small product builds",
            body: "Landing pages, dashboards, or a focused feature that needs to ship quickly.",
        },
        {
            title: "Front-end help",
            body: "Design systems, accessibility passes, or untangling a component that got out of hand.",
        },
        {
            title: "Open source",
            body: "Documentation, bug fixes, and small improvements to tools I already use.",
        },
    ],
    cta: "Tell me about the project",
};

export const consulting = {
    title: "Consulting",
    intro: "Sometimes you do not need another developer — you need a second pair of eyes on the plan. I offer short, practical sessions for teams building on the web.",
    points: [
        {
            title: "Architecture review",
            body: "A focused look at your stack, data flow, and the decisions that will be expensive to change later.",
        },
        {
            title: "Performance audit",
            body: "Find the slow pages, the oversized bundles, and the fixes worth doing first.",
        },
        {
            title: "AI workflow",
            body: "Where generative AI actually helps your team, and where it adds review overhead.",
        },
    ],
    cta: "Start a conversation",
};
