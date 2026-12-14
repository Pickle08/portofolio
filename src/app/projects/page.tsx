import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/content";
import { PageFooter, PageIntro } from "@/components/site/PageIntro";

export const metadata: Metadata = {
    title: "Projects",
    description:
        "Products and platforms I've designed and shipped — from web apps to internal tools.",
};

export default function ProjectsPage() {
    return (
        <div>
            <PageIntro title="projects">
                Products and platforms I&apos;ve designed and shipped — spanning
                web apps, internal tools, and small experiments.
            </PageIntro>

            <div className="divide-y divide-gray-200 border-y border-gray-200">
                {projects.map((project) => (
                    <Link
                        key={project.slug}
                        href={`/projects/${project.slug}`}
                        className="group block py-7">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
                            <div
                                className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${project.accent} font-pixel text-xl text-white shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5`}>
                                {project.initials}
                            </div>

                            <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <span className="rounded-full bg-ink px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-bg">
                                        {project.category}
                                    </span>
                                    {project.badges.map((badge) => (
                                        <span
                                            key={badge}
                                            className="rounded-full border border-gray-300 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-gray-500">
                                            {badge}
                                        </span>
                                    ))}
                                    <span className="ml-auto font-mono text-[10px] text-gray-400">
                                        {project.year}
                                    </span>
                                </div>

                                <div className="mt-2.5 flex items-baseline gap-2">
                                    <h2 className="font-pixel text-lg leading-tight text-ink group-hover:text-gray-600">
                                        {project.title}
                                    </h2>
                                    <ArrowUpRight
                                        className="h-4 w-4 shrink-0 text-gray-300 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                                        strokeWidth={1.6}
                                    />
                                </div>

                                <p className="mt-1.5 max-w-xl text-[14px] leading-relaxed text-gray-600">
                                    {project.description}
                                </p>

                                <div className="mt-3 flex flex-wrap gap-1.5">
                                    {project.stack.map((item) => (
                                        <span
                                            key={item}
                                            className="rounded border border-gray-200 bg-gray-50 px-1.5 py-0.5 font-mono text-[10px] text-gray-500">
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            <PageFooter />
        </div>
    );
}
