import type { Metadata } from "next";
import { certifications } from "@/data/content";
import { PageFooter, PageIntro } from "@/components/site/PageIntro";

export const metadata: Metadata = {
    title: "Certifications",
    description:
        "Credentials across engineering, cloud, and AI.",
};

const CATEGORY_ORDER = [
    "AI",
    "Engineering",
    "Cloud & DevOps",
    "Data",
];

export default function CertificationsPage() {
    const groups = CATEGORY_ORDER.map((category) => ({
        category,
        items: certifications.filter((item) => item.category === category),
    })).filter((group) => group.items.length > 0);

    return (
        <div>
            <PageIntro title="certifications">
                Credentials across AI, cloud, and engineering — each one
                something I actually finished, not just signed up for.
            </PageIntro>

            <div className="space-y-10 border-t border-gray-200 pt-8">
                {groups.map((group) => (
                    <section key={group.category}>
                        <div className="mb-4 flex items-baseline justify-between">
                            <h2 className="font-pixel text-base">{group.category}</h2>
                            <span className="font-mono text-[10px] uppercase tracking-wider text-gray-400">
                                {group.items.length} credentials
                            </span>
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            {group.items.map((item) => {
                                const inner = (
                                    <>
                                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-gray-200 bg-bg font-mono text-[11px] font-semibold text-gray-600">
                                            {item.mark}
                                        </span>
                                        <div className="min-w-0 flex-1">
                                            <h3 className="text-[14px] font-semibold leading-snug text-ink">
                                                {item.title}
                                            </h3>
                                            <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-gray-400">
                                                {item.issuer
                                                    ? `${item.issuer} · ${item.year}`
                                                    : item.year}
                                            </p>
                                        </div>
                                        <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.16em] text-gray-400 group-hover:text-ink">
                                            {item.href ? "verify ↗" : "credential"}
                                        </span>
                                    </>
                                );
                                const className =
                                    "group flex items-start gap-4 rounded-xl border border-gray-200 bg-gradient-to-b from-gray-50 to-bg p-4 transition hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-[0_14px_30px_-20px_rgba(10,10,10,0.35)] dark:from-gray-900";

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
                ))}
            </div>

            <PageFooter />
        </div>
    );
}
