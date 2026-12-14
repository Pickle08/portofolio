import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { affiliations } from "@/data/content";
import { PageFooter, PageIntro } from "@/components/site/PageIntro";

export const metadata: Metadata = {
    title: "Affiliations",
    description:
        "Associations and communities I'm part of — and the ones I've helped build.",
};

export default function AffiliationsPage() {
    return (
        <div>
            <PageIntro title="affiliations">
                Associations and communities I&apos;m part of — and the ones
                I&apos;ve helped build along the way.
            </PageIntro>

            <div className="divide-y divide-gray-200 border-y border-gray-200">
                {affiliations.map((item) => {
                    const inner = (
                        <>
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-gray-50 font-mono text-[13px] font-semibold text-gray-600">
                                {item.initials}
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="font-mono text-[10px] uppercase tracking-wider text-gray-400">
                                    {item.role}
                                </p>
                                <h2 className="mt-1 text-[15px] font-semibold text-ink group-hover:text-gray-600">
                                    {item.name}
                                </h2>
                                <p className="mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-gray-500">
                                    {item.description}
                                </p>
                            </div>
                            {item.href && (
                                <ArrowUpRight
                                    className="mt-1 h-4 w-4 shrink-0 text-gray-300 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                                    strokeWidth={1.6}
                                />
                            )}
                        </>
                    );

                    return item.href ? (
                        <a
                            key={item.name}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-start gap-4 py-6">
                            {inner}
                        </a>
                    ) : (
                        <div
                            key={item.name}
                            className="group flex items-start gap-4 py-6">
                            {inner}
                        </div>
                    );
                })}
            </div>

            <PageFooter />
        </div>
    );
}
