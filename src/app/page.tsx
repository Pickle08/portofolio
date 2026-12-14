import Link from "next/link";
import {
    Bot,
    Brain,
    Code2,
    Monitor,
    PenTool,
    Rocket,
    Smartphone,
    Sparkles,
    Wand2,
} from "lucide-react";
import { site } from "@/data/site";
import {
    affiliations,
    certifications,
    experience,
    stack,
    stats,
} from "@/data/content";
import Avatar from "@/components/site/Avatar";
import ModalButton from "@/components/site/ModalButton";
import ProjectDeck from "@/components/home/ProjectDeck";
import GithubGraph from "@/components/home/GithubGraph";
import GuideTour from "@/components/site/GuideTour";
import { Arrow, SubHeading } from "@/components/site/PageIntro";
import { getContributions } from "@/lib/github";

export default async function Home() {
    const contributions = await getContributions(
        site.githubHandle.replace(/^@/, ""),
    );

    return (
        <div>
            {/* Hero */}
            <section className="relative pt-20 pb-16 sm:pt-28">
                <div className="grid gap-9 sm:grid-cols-[18rem_1fr] sm:items-start sm:gap-10">
                    <div className="reveal d1 mx-auto w-full max-w-[18rem] sm:mx-0">
                        <Avatar initials="AD" />
                    </div>

                    <div>
                        <h1
                            data-guide="name"
                            className="reveal d2 font-pixel text-3xl leading-none sm:text-[2.6rem]">
                            {site.name}
                        </h1>

                        <p className="intro-copy reveal d3 mt-6 text-[15px] text-gray-600">
                            I&apos;m a{" "}
                            <span className="intro-tag">
                                <Code2 strokeWidth={1.7} />
                                full-stack
                            </span>{" "}
                            developer. I build modern{" "}
                            <span className="intro-tag">
                                <Monitor strokeWidth={1.7} />
                                web
                            </span>{" "}
                            &amp;{" "}
                            <span className="intro-tag">
                                <Smartphone strokeWidth={1.7} />
                                mobile apps
                            </span>
                            , and these days I&apos;m focused on{" "}
                            <span className="intro-ai">
                                <span className="intro-logos" aria-hidden="true">
                                    <span className="intro-logo">
                                        <Sparkles strokeWidth={1.8} />
                                    </span>
                                    <span className="intro-logo">
                                        <Bot strokeWidth={1.8} />
                                    </span>
                                    <span className="intro-logo">
                                        <Brain strokeWidth={1.8} />
                                    </span>
                                    <span className="intro-logo">
                                        <Wand2 strokeWidth={1.8} />
                                    </span>
                                </span>
                                generative AI
                            </span>
                            .
                        </p>

                        <p className="intro-copy reveal d4 mt-5 text-[15px] text-gray-600">
                            Right now I&apos;m building{" "}
                            <span className="intro-tag">
                                <Rocket strokeWidth={1.7} />
                                cool new stuff
                            </span>{" "}
                            every day. I love turning{" "}
                            <span className="intro-tag">
                                <PenTool strokeWidth={1.7} />
                                rough ideas
                            </span>{" "}
                            into things people actually use.
                        </p>

                        <div
                            data-guide="socials"
                            className="reveal d5 mt-7 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[12px] text-gray-500">
                            <a
                                href={site.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-ink">
                                github ↗
                            </a>
                            <a
                                href={site.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-ink">
                                linkedin ↗
                            </a>
                            <a
                                href={site.instagram}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-ink">
                                instagram ↗
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Affiliations strip */}
            <section aria-label="Affiliations" className="border-t border-gray-200 py-5">
                <div className="grid grid-cols-3 divide-x divide-gray-200">
                    {affiliations.map((item, index) => {
                        const content = (
                            <>
                                <span className="flex h-8 shrink-0 items-center">
                                    <span className="flex h-7 w-7 items-center justify-center rounded-md border border-gray-200 bg-bg font-mono text-[10px] font-semibold text-gray-600 transition-opacity group-hover:opacity-60">
                                        {item.initials}
                                    </span>
                                </span>
                                <span className="min-w-0 font-mono leading-tight">
                                    <span className="block text-[12px] font-semibold">
                                        {item.name}
                                    </span>
                                    <span className="mt-1 block whitespace-nowrap text-[9px] uppercase tracking-wider text-gray-500 sm:text-[10px]">
                                        {item.role}
                                    </span>
                                </span>
                            </>
                        );
                        const className =
                            "group flex min-w-0 flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-3 " +
                            (index === 0
                                ? "pr-3 sm:pr-5"
                                : index === 1
                                  ? "px-3 sm:px-5"
                                  : "pl-3 sm:pl-5");

                        return item.href ? (
                            <a
                                key={item.name}
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={className}>
                                {content}
                            </a>
                        ) : (
                            <div key={item.name} className={className}>
                                {content}
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Stats */}
            <section
                data-guide="stats"
                className={`grid divide-x divide-gray-200 border-t border-gray-200 ${
                    stats.length === 2
                        ? "grid-cols-2"
                        : stats.length === 3
                          ? "grid-cols-3"
                          : "grid-cols-1"
                }`}>
                {stats.map((stat, index) => {
                    const inner = (
                        <>
                            <div className="flex items-center gap-1">
                                <span className="font-pixel text-lg leading-none">
                                    {stat.value}
                                </span>
                                <Arrow />
                            </div>
                            <div className="mt-2 font-mono text-[11px] uppercase tracking-wider text-gray-500 group-hover:text-ink">
                                {stat.label}
                            </div>
                        </>
                    );
                    const className =
                        "group block text-left py-6 " +
                        (index === 0
                            ? "pr-3 sm:pr-5"
                            : index === stats.length - 1
                              ? "pl-3 sm:pl-5"
                              : "px-3 sm:px-5");

                    if ("modal" in stat && stat.modal) {
                        return (
                            <div key={stat.label} className={className}>
                                <ModalButton
                                    panel={stat.modal}
                                    className="group block text-left">
                                    {inner}
                                </ModalButton>
                            </div>
                        );
                    }
                    return (
                        <div key={stat.label} className={className}>
                            <Link href={stat.href} className="group block">
                                {inner}
                            </Link>
                        </div>
                    );
                })}
            </section>

            <div
                aria-hidden="true"
                className="halftone halftone-wide mask-fade-x my-2 h-6 w-full opacity-[0.18]"
            />

            {/* Projects */}
            <section id="projects" className="py-14">
                <SubHeading
                    index="01"
                    label="projects"
                    action={{ href: "/projects", label: "all projects →" }}
                />
                <ProjectDeck />
            </section>

            {/* Experience */}
            <section id="experience" className="py-14">
                <SubHeading
                    index="02"
                    label="experience"
                    action={{ href: "/experience", label: "full history →" }}
                />
                <div className="divide-y divide-gray-200 border-y border-gray-200">
                    {experience.map((item) => (
                        <Link
                            key={`${item.company}-${item.period}`}
                            href="/experience"
                            className="group grid grid-cols-12 items-baseline gap-3 py-2.5 hover:bg-gray-50/80 dark:hover:bg-gray-900/60">
                            <div className="col-span-2 font-mono text-[11px] text-gray-400">
                                {item.year}
                            </div>
                            <div className="col-span-10 text-[14px] font-medium text-ink sm:col-span-6">
                                {item.role}
                            </div>
                            <div className="col-span-12 text-[13px] text-gray-500 sm:col-span-4 sm:text-right">
                                {item.company}
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="mt-7">
                    <div className="mb-4 flex items-baseline justify-between">
                        <h3 className="font-mono text-[11px] uppercase tracking-wider text-gray-400">
                            Stack
                        </h3>
                        <Link
                            href="/stack"
                            className="font-mono text-[11px] uppercase tracking-wider text-gray-500 hover:text-ink">
                            view all →
                        </Link>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {stack
                            .flatMap((group) => group.items)
                            .slice(0, 12)
                            .map((item) => (
                                <span
                                    key={item}
                                    className="rounded-md border border-gray-200 bg-bg px-2.5 py-1 font-mono text-[12px] text-gray-600">
                                    {item}
                                </span>
                            ))}
                        <Link
                            href="/stack"
                            className="rounded-md border border-dashed border-gray-300 px-2.5 py-1 font-mono text-[12px] text-gray-500 hover:border-gray-500 hover:text-ink">
                            + more
                        </Link>
                    </div>
                </div>
            </section>

            {/* Certifications */}
            <section id="certifications" className="py-14">
                <SubHeading
                    index="03"
                    label="certifications"
                    action={{
                        href: "/certifications",
                        label: "all certifications →",
                    }}
                />
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {certifications
                        .filter((item) => item.featured)
                        .map((item) => {
                            const inner = (
                                <>
                                    <span
                                        aria-hidden="true"
                                        className="pointer-events-none absolute inset-[5px] rounded-lg border border-gray-200/70"
                                    />
                                    <span className="relative flex h-9 w-9 items-center justify-center rounded-md border border-gray-200 bg-bg font-mono text-[11px] font-semibold text-gray-600">
                                        {item.mark}
                                    </span>
                                    <h3 className="relative mt-3 text-[13px] font-semibold leading-snug text-ink">
                                        {item.title}
                                    </h3>
                                    {item.issuer && (
                                        <p className="relative mt-1 font-mono text-[9.5px] uppercase tracking-wider text-gray-400">
                                            {item.issuer}
                                        </p>
                                    )}
                                    <div className="relative mt-3 flex items-center gap-1.5 text-gray-300 group-hover:text-ink">
                                        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-gray-400 group-hover:text-ink">
                                            {item.year} ·{" "}
                                            {item.href ? "verify" : "credential"}
                                        </span>
                                    </div>
                                </>
                            );
                            const className =
                                "group relative flex flex-col items-center rounded-xl bg-gradient-to-b from-gray-50 to-bg px-4 py-5 text-center shadow-[0_8px_22px_-14px_rgba(10,10,10,0.25)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-20px_rgba(10,10,10,0.4)] dark:from-gray-900";

                            return item.href ? (
                                <a
                                    key={item.title}
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={className}>
                                    {inner}
                                </a>
                            ) : (
                                <div key={item.title} className={className}>
                                    {inner}
                                </div>
                            );
                        })}
                </div>
            </section>

            {/* Affiliations */}
            <section id="affiliations" className="py-14">
                <SubHeading
                    index="04"
                    label="affiliations"
                    action={{ href: "/affiliations", label: "all affiliations →" }}
                />
                <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                    {affiliations.map((item) => (
                        <Link
                            key={item.name}
                            href="/affiliations"
                            className="group inline-flex items-center gap-3">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gray-200 bg-bg font-mono text-[11px] font-semibold text-gray-600">
                                {item.initials}
                            </span>
                            <div>
                                <div className="text-[13px] font-medium leading-snug text-ink group-hover:text-gray-500">
                                    {item.name}
                                </div>
                                <div className="font-mono text-[10px] uppercase tracking-wider text-gray-400">
                                    {item.role}
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* GitHub */}
            <section id="github" className="py-14">
                <div className="mb-6 flex items-baseline justify-between">
                    <h2 className="font-pixel text-sm text-gray-400">05 — github</h2>
                    <a
                        href={site.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[11px] uppercase tracking-wider text-gray-500 hover:text-ink">
                        {site.githubHandle} ↗
                    </a>
                </div>

                <a
                    href={site.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block">
                    {contributions ? (
                        <GithubGraph weeks={contributions.weeks} />
                    ) : (
                        <p className="font-mono text-[11px] uppercase tracking-wider text-gray-500 group-hover:text-ink">
                            see activity on github ↗
                        </p>
                    )}
                </a>

                <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-gray-400">
                    {contributions
                        ? `${contributions.total} contributions in the last year — via GitHub`
                        : "a year of building"}
                </p>
            </section>

            <div
                aria-hidden="true"
                className="halftone halftone-wide mask-fade-x mb-12 mt-2 h-10 w-full opacity-[0.15]"
            />

            {/* Contact */}
            <section className="border-t border-gray-200 py-10">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <h2 className="font-pixel text-lg leading-none">say hello</h2>
                        <p className="mt-2 max-w-sm text-[13.5px] leading-relaxed text-gray-500">
                            For work, collabs, or just to say hi — drop me a line.
                        </p>
                    </div>
                    <div className="flex flex-col gap-2 sm:items-end">
                        <a
                            href={`mailto:${site.email}`}
                            className="font-mono text-[13px] text-ink hover:text-gray-500">
                            {site.email} ↗
                        </a>
                    </div>
                </div>

                <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 pt-6 font-mono text-[11px] text-gray-400">
                    <span>© 2026 {site.name}</span>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <a
                            href={site.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-ink">
                            github
                        </a>
                        <a
                            href={site.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-ink">
                            linkedin
                        </a>
                        <a
                            href={site.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-ink">
                            instagram
                        </a>
                        <a href="/llms.txt" className="hover:text-ink">
                            llms.txt
                        </a>
                    </div>
                </div>
            </section>
            <GuideTour />
        </div>
    );
}
