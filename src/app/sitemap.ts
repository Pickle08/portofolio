import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { projects } from "@/data/content";

const UPDATED = new Date("2026-12-13");

export default function sitemap(): MetadataRoute.Sitemap {
    const base = site.url.replace(/\/$/, "");

    const pages: { path: string; priority: number; freq: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
        { path: "", priority: 1, freq: "weekly" },
        { path: "/projects", priority: 0.9, freq: "monthly" },
        { path: "/experience", priority: 0.8, freq: "monthly" },
        { path: "/stack", priority: 0.7, freq: "monthly" },
        { path: "/certifications", priority: 0.7, freq: "monthly" },
        { path: "/affiliations", priority: 0.7, freq: "monthly" },
        { path: "/collabs", priority: 0.6, freq: "monthly" },
        { path: "/consulting", priority: 0.6, freq: "monthly" },
    ];

    return [
        ...pages.map((page) => ({
            url: `${base}${page.path}`,
            lastModified: UPDATED,
            changeFrequency: page.freq,
            priority: page.priority,
        })),
        ...projects.map((project) => ({
            url: `${base}/projects/${project.slug}`,
            lastModified: UPDATED,
            changeFrequency: "monthly" as const,
            priority: 0.8,
        })),
    ];
}
