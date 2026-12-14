import type { Metadata } from "next";
import { stack } from "@/data/content";
import { PageFooter, PageIntro } from "@/components/site/PageIntro";

export const metadata: Metadata = {
    title: "Stack",
    description:
        "The tools, frameworks, and platforms I reach for across the front end, back end, and everything in between.",
};

export default function StackPage() {
    return (
        <div>
            <PageIntro title="tech stack">
                The tools, frameworks, and platforms I reach for — across the
                front end, back end, infrastructure, and the things I&apos;m still
                learning.
            </PageIntro>

            <div className="divide-y divide-gray-200 border-t border-gray-200">
                {stack.map((group) => (
                    <section key={group.group} className="py-7">
                        <div className="flex items-baseline justify-between gap-4">
                            <h2 className="font-pixel text-base">{group.group}</h2>
                            <span className="font-mono text-[10px] uppercase tracking-wider text-gray-400">
                                {group.items.length} tools
                            </span>
                        </div>
                        <div className="mt-4 flex flex-wrap gap-2">
                            {group.items.map((item) => (
                                <span
                                    key={item}
                                    className="rounded-md border border-gray-200 bg-gray-50 px-2.5 py-1 font-mono text-[12px] text-gray-600 transition-colors hover:border-gray-400 hover:text-ink">
                                    {item}
                                </span>
                            ))}
                        </div>
                    </section>
                ))}
            </div>

            <p className="mt-8 max-w-lg font-mono text-[11px] leading-relaxed text-gray-400">
                This list changes often. The short version: TypeScript, React,
                Next.js, and a healthy respect for boring technology.
            </p>

            <PageFooter />
        </div>
    );
}
