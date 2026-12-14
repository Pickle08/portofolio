"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/content";

function Laurel({ mirrored = false }: { mirrored?: boolean }) {
    return (
        <span className={mirrored ? "inline-flex -scale-x-100" : "inline-flex"}>
            <svg
                viewBox="0 0 13 22"
                fill="currentColor"
                aria-hidden="true"
                className="h-[17px] w-auto shrink-0">
                <path
                    d="M0 -4C2.1 -2.6 2.1 2.6 0 4C-2.1 2.6 -2.1 -2.6 0 -4Z"
                    transform="translate(8 5) rotate(46)"
                />
                <path
                    d="M0 -4.3C2.3 -2.8 2.3 2.8 0 4.3C-2.3 2.8 -2.3 -2.8 0 -4.3Z"
                    transform="translate(4.6 11) rotate(14)"
                />
                <path
                    d="M0 -4C2.1 -2.6 2.1 2.6 0 4C-2.1 2.6 -2.1 -2.6 0 -4Z"
                    transform="translate(8 17) rotate(-30)"
                />
            </svg>
        </span>
    );
}

export default function ProjectDeck() {
    const [center, setCenter] = useState(0);
    // Only the featured projects appear in the home deck; the rest live on /projects.
    const featured = projects.filter((project) => project.featured);
    const deckProjects = featured.length > 0 ? featured : projects;
    const total = deckProjects.length;

    return (
        <div className="deck" data-deck>
            {deckProjects.map((project, index) => {
                const offset = (((index - center) % total) + total) % total;
                const position =
                    offset === 0 ? "is-center" : offset === 1 ? "is-right" : "is-left";

                return (
                    <article
                        key={project.slug}
                        className={`deck-card ${position} flex flex-col rounded-2xl border border-gray-200 bg-bg p-5`}>
                        {position !== "is-center" && (
                            <button
                                type="button"
                                onClick={() => setCenter(index)}
                                aria-label={`Show ${project.title}`}
                                className="deck-pick absolute inset-0 z-20 cursor-pointer rounded-2xl"
                            />
                        )}

                        <div
                            className="contents"
                            inert={position !== "is-center"}>
                            <div className="flex flex-wrap items-center gap-1.5">
                                {project.award ? (
                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-bg">
                                        <Laurel />
                                        {project.award}
                                        <Laurel mirrored />
                                    </span>
                                ) : (
                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-bg">
                                        {project.category ?? "Project"}
                                    </span>
                                )}
                                {project.badges.slice(0, 2).map((badge) => (
                                    <span
                                        key={badge}
                                        className="rounded-full border border-gray-300 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-gray-500">
                                        {badge}
                                    </span>
                                ))}
                            </div>

                            <div className="mt-4 flex items-center gap-3.5">
                                <div
                                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${project.accent} font-pixel text-[15px] text-white shadow-sm`}>
                                    {project.initials}
                                </div>
                                <h3 className="font-pixel text-base leading-tight text-ink">
                                    {project.title}
                                </h3>
                            </div>

                            <p className="mt-3 line-clamp-2 text-[13px] leading-relaxed text-gray-600">
                                {project.tagline}
                            </p>

                            <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
                                {project.links.slice(0, 2).map((link) =>
                                    link.external ? (
                                        <a
                                            key={link.label}
                                            href={link.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 rounded-full border border-gray-300 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-wider text-gray-600 transition-colors hover:border-gray-500 hover:text-ink">
                                            {link.label}
                                            <ArrowUpRight
                                                className="h-3 w-3"
                                                strokeWidth={1.8}
                                            />
                                        </a>
                                    ) : (
                                        <Link
                                            key={link.label}
                                            href={link.href}
                                            className="inline-flex items-center gap-1 rounded-full border border-gray-300 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-wider text-gray-600 transition-colors hover:border-gray-500 hover:text-ink">
                                            {link.label}
                                            <ArrowUpRight
                                                className="h-3 w-3"
                                                strokeWidth={1.8}
                                            />
                                        </Link>
                                    ),
                                )}
                                <Link
                                    href={`/projects/${project.slug}`}
                                    className="ml-auto font-mono text-[9.5px] uppercase tracking-wider text-gray-400 transition-colors hover:text-ink">
                                    case study →
                                </Link>
                            </div>
                        </div>
                    </article>
                );
            })}
        </div>
    );
}
