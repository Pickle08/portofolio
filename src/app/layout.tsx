import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import SiteProvider from "@/components/site/SiteProvider";
import SiteChrome from "@/components/site/SiteChrome";

const geist = Geist({
    variable: "--font-geist",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

const sourceSerif = Source_Serif_4({
    variable: "--font-source-serif",
    subsets: ["latin"],
});

const description =
    "Full-stack developer building modern web apps, mobile apps, and small tools that people actually use.";

const socialLinks = [site.github, site.linkedin, site.instagram].filter(
    (href) => !href.includes("username"),
);

export const metadata: Metadata = {
    metadataBase: new URL(site.url),
    title: {
        default: `${site.name} — ${site.role}`,
        template: `%s — ${site.name}`,
    },
    description,
    applicationName: site.name,
    authors: [{ name: site.name, url: site.url }],
    creator: site.name,
    publisher: site.name,
    keywords: [
        "full-stack developer",
        "web developer",
        "portfolio",
        "Next.js",
        "React",
        "TypeScript",
        "Indonesia",
    ],
    alternates: {
        canonical: "/",
        types: {
            "text/plain": "/llms.txt",
        },
    },
    openGraph: {
        type: "website",
        locale: "en_US",
        url: "/",
        siteName: site.name,
        title: `${site.name} — ${site.role}`,
        description,
    },
    twitter: {
        card: "summary_large_image",
        title: `${site.name} — ${site.role}`,
        description,
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    colorScheme: "light dark",
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#ffffff" },
        { media: "(prefers-color-scheme: dark)", color: "#0c0c0f" },
    ],
};

/* Apply the saved theme before paint so there is no flash. */
const themeScript = `(function(){try{var k='theme',v=localStorage.getItem(k)||'system';var d=v==='dark'||(v==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);}catch(e){}})();`;

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Person",
            "@id": `${site.url}/#person`,
            name: site.name,
            url: site.url,
            jobTitle: site.role,
            description,
            email: `mailto:${site.email}`,
            address: {
                "@type": "PostalAddress",
                addressCountry: "ID",
            },
            sameAs: socialLinks,
        },
        {
            "@type": "WebSite",
            "@id": `${site.url}/#website`,
            url: site.url,
            name: site.name,
            description,
            publisher: { "@id": `${site.url}/#person` },
            inLanguage: "en",
        },
    ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en"
            suppressHydrationWarning
            className={`${geist.variable} ${geistMono.variable} ${sourceSerif.variable}`}>
            <body className="relative min-h-screen overflow-x-hidden bg-bg font-sans text-ink antialiased">
                <link rel="describedby" href="/llms.txt" />
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />

                {/* Page-wide halftone backdrop */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none fixed inset-0 z-0">
                    <div className="halftone halftone-wide mask-tr absolute right-0 top-0 h-[70vh] w-[65vw] opacity-[0.16]" />
                    <div className="halftone mask-bl absolute bottom-0 left-0 h-[60vh] w-[55vw] opacity-[0.13]" />
                </div>

                <SiteProvider>
                    <SiteChrome />
                    <main id="top" className="relative z-10 lg:pl-56">
                        <div className="mx-auto max-w-2xl px-6">
                            {children}
                        </div>
                    </main>
                </SiteProvider>
            </body>
        </html>
    );
}
