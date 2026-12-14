import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/content";
import { PageFooter } from "@/components/site/PageIntro";

export function generateStaticParams() {
    return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata(
    props: PageProps<"/projects/[slug]">,
): Promise<Metadata> {
    const { slug } = await props.params;
    const project = projects.find((item) => item.slug === slug);
    if (!project) return { title: "Project" };
    return {
        title: project.title,
        description: project.description,
    };
}

export default function ProjectPage(props: PageProps<"/projects/[slug]">) {
    return (
        <Suspense fallback={<ProjectFallback />}>
            <ProjectDetail params={props.params} />
        </Suspense>
    );
}

function ProjectFallback() {
    return (
        <div className="pt-20 sm:pt-28" aria-hidden="true">
            <div className="h-3 w-24 rounded bg-gray-200/70" />
            <div className="mt-7 flex items-start gap-4">
                <div className="h-16 w-16 shrink-0 rounded-2xl bg-gray-200/70" />
                <div className="flex-1 space-y-2.5 pt-1">
                    <div className="h-3 w-20 rounded bg-gray-200/70" />
                    <div className="h-7 w-1/2 rounded bg-gray-200/70" />
                </div>
            </div>
            <div className="mt-6 h-4 w-full max-w-xl rounded bg-gray-200/70" />
            <div className="mt-2 h-4 w-2/3 rounded bg-gray-200/70" />
        </div>
    );
}

async function ProjectDetail({
    params,
}: {
    params: PageProps<"/projects/[slug]">["params"];
}) {
    const { slug } = await params;
    const project = projects.find((item) => item.slug === slug);
    if (!project) notFound();

    const index = projects.findIndex((item) => item.slug === slug);
    const next = projects[(index + 1) % projects.length];

    return (
        <div>
            <section className="reveal relative pt-20 sm:pt-28">
                <Link
                    href="/projects"
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-gray-400 hover:text-ink">
                    <ArrowLeft className="h-3 w-3" strokeWidth={1.8} />
                    all projects
                </Link>

                <div className="mt-7 flex items-start gap-4">
                    <div
                        className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${project.accent} font-pixel text-xl text-white shadow-sm`}>
                        {project.initials}
                    </div>
                    <div>
                        <div className="flex flex-wrap items-center gap-1.5">
                            <span className="rounded-full bg-ink px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-bg">
                                {project.category}
                            </span>
                            <span className="font-mono text-[10px] uppercase tracking-wider text-gray-400">
                                {project.year}
                            </span>
                        </div>
                        <h1 className="mt-2 font-pixel text-2xl leading-tight sm:text-3xl">
                            {project.title}
                        </h1>
                    </div>
                </div>

                <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-gray-600">
                    {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                    {project.links.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            target={link.external ? "_blank" : undefined}
                            rel={link.external ? "noopener noreferrer" : undefined}
                            className="inline-flex items-center gap-1.5 rounded-md border border-gray-300 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-ink transition-colors hover:border-ink">
                            {link.label}
                            <ArrowUpRight className="h-3 w-3" strokeWidth={1.8} />
                        </a>
                    ))}
                </div>
            </section>

            <section className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-gray-200 bg-gray-200 sm:grid-cols-4">
                {[
                    { label: "Year", value: project.year },
                    { label: "Category", value: project.category },
                    { label: "Role", value: "Design & build" },
                    { label: "Stack", value: `${project.stack.length} tools` },
                ].map((item) => (
                    <div key={item.label} className="bg-bg px-4 py-3.5">
                        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-gray-400">
                            {item.label}
                        </p>
                        <p className="mt-1.5 text-[13px] font-medium text-ink">
                            {item.value}
                        </p>
                    </div>
                ))}
            </section>

            <div className="space-y-10 py-12">
                <div>
                    <h2 className="font-pixel text-sm text-gray-400">
                        01 — the problem
                    </h2>
                    <p className="rec-quote mt-3 text-[16px] leading-relaxed text-gray-700">
                        {project.problem}
                    </p>
                </div>

                <div>
                    <h2 className="font-pixel text-sm text-gray-400">
                        02 — what i did
                    </h2>
                    <p className="rec-quote mt-3 text-[16px] leading-relaxed text-gray-700">
                        {project.role}
                    </p>
                </div>

                <div>
                    <h2 className="font-pixel text-sm text-gray-400">
                        03 — the result
                    </h2>
                    <p className="rec-quote mt-3 text-[16px] leading-relaxed text-gray-700">
                        {project.result}
                    </p>
                </div>

                <div>
                    <h2 className="font-pixel text-sm text-gray-400">stack</h2>
                    <div className="mt-3 flex flex-wrap gap-2">
                        {project.stack.map((item) => (
                            <span
                                key={item}
                                className="rounded-md border border-gray-200 bg-gray-50 px-2.5 py-1 font-mono text-[12px] text-gray-600">
                                {item}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            <Link
                href={`/projects/${next.slug}`}
                className="group flex items-center justify-between border-y border-gray-200 py-5">
                <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-gray-400">
                        next project
                    </p>
                    <p className="mt-1 text-[14px] font-medium text-ink group-hover:text-gray-600">
                        {next.title}
                    </p>
                </div>
                <ArrowUpRight
                    className="h-5 w-5 text-gray-300 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                    strokeWidth={1.5}
                />
            </Link>

            <PageFooter />
        </div>
    );
}
