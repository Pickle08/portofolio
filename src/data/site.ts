/**
 * Identitas utama portfolio.
 * Ganti nilai di sini — seluruh halaman membaca data dari file ini.
 */
export const site = {
    name: "Ardhi Amin D.",
    shortName: "Ardhi",
    role: "Full-Stack Developer",
    tagline: "Membangun web & aplikasi mobile yang rapi dan cepat.",
    location: "Indonesia",
    // Set NEXT_PUBLIC_SITE_URL in production (e.g. https://your-domain.com).
    url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com").replace(
        /\/$/,
        "",
    ),
    /* Add a portrait to switch the hero from the placeholder to a real photo.
       Set gazeBase to a folder with center.webp + the eight direction images. */
    photo: "/image/gaze/center.webp" as string | undefined,
    gazeBase: "/image/gaze" as string | undefined,
    email: "ardhiamin08@gmail.com",
    github: "https://github.com/Pickle08",
    githubHandle: "@Pickle08",
    linkedin: "https://www.linkedin.com/in/ardhi-darmawan-3418ba378/",
    instagram: "https://www.instagram.com/ardhi_a.d/",
    cvUrl: undefined as string | undefined,
} as const;

export const navGroups = [
    [
        { href: "/collabs", label: "Collabs", icon: "collabs" },
        { href: "/consulting", label: "Consulting", icon: "consulting" },
    ],
    [
        { href: "/projects", label: "Projects", icon: null },
        { href: "/experience", label: "Experience", icon: null },
        { href: "/stack", label: "Stack", icon: null },
        { href: "/certifications", label: "Certifications", icon: null },
        { href: "/affiliations", label: "Affiliations", icon: null },
    ],
] as const;
