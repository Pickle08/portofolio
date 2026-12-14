import type { Metadata } from "next";
import { experience } from "@/data/content";
import { PageFooter, PageIntro } from "@/components/site/PageIntro";

export const metadata: Metadata = {
    title: "Experience",
    description:
        "My work history as a developer — from freelance builds to full-stack product work.",
};

export default function ExperiencePage() {
    return (
        <div>
            <PageIntro title="experience">
                Building across the stack — from first sketches and design systems
                to shipped features, deployments, and the occasional late-night
                bug.
            </PageIntro>

            <div className="border-t border-gray-200">
                {experience.map((item) => (
                    <article
                        key={`${item.company}-${item.period}`}
                        className="grid grid-cols-1 gap-4 border-b border-gray-200 py-7 sm:grid-cols-[10rem_1fr] sm:gap-6">
                        <div className="flex items-start gap-3 sm:flex-col sm:gap-2">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-gray-200 bg-gray-50 font-mono text-[11px] font-semibold text-gray-600">
                                {item.company
                                    .split(/\s+/)
                                    .filter((word) => /[A-Za-z]/.test(word))
                                    .slice(0, 2)
                                    .map((word) => word[0])
                                    .join("")}
                            </div>
                            <div>
                                <p className="text-[13px] font-medium leading-snug text-ink">
                                    {item.company}
                                </p>
                                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-gray-400">
                                    {item.period}
                                </p>
                            </div>
                        </div>

                        <div>
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <h2 className="text-[16px] font-semibold text-ink">
                                    {item.role}
                                </h2>
                                <span className="font-mono text-[10px] uppercase tracking-wider text-gray-400">
                                    {item.year}
                                </span>
                            </div>

                            <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-gray-600">
                                {item.summary}
                            </p>

                            <ul className="mt-3 space-y-1.5">
                                {item.bullets.map((bullet) => (
                                    <li
                                        key={bullet}
                                        className="flex gap-2 text-[13.5px] leading-relaxed text-gray-600">
                                        <span className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-gray-400" />
                                        {bullet}
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-4 flex flex-wrap gap-1.5">
                                {item.stack.map((tool) => (
                                    <span
                                        key={tool}
                                        className="rounded border border-gray-200 bg-gray-50 px-1.5 py-0.5 font-mono text-[10px] text-gray-500">
                                        {tool}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </article>
                ))}
            </div>

            <PageFooter />
        </div>
    );
}
