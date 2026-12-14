import Link from "next/link";
import { site } from "@/data/site";

export function PageIntro({
    title,
    children,
}: {
    title: string;
    children?: React.ReactNode;
}) {
    return (
        <section className="reveal relative pt-20 pb-10 sm:pt-28">
            <h1 className="font-pixel text-3xl leading-none sm:text-[2.6rem] lowercase">
                {title}
            </h1>
            {children && (
                <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-gray-600">
                    {children}
                </p>
            )}
        </section>
    );
}

export function PageFooter() {
    return (
        <footer className="flex items-center justify-between border-t border-gray-200 py-8 font-mono text-[11px] text-gray-400">
            <span>© 2026 {site.name}</span>
            <Link href="/" className="uppercase tracking-wider hover:text-ink">
                ← back to site
            </Link>
        </footer>
    );
}

export function SubHeading({
    index,
    label,
    action,
}: {
    index?: string;
    label: string;
    action?: { href: string; label: string };
}) {
    return (
        <div className="mb-7 flex items-baseline justify-between gap-4">
            <h2 className="font-pixel text-sm text-gray-400">
                {index ? `${index} — ${label}` : label}
            </h2>
            {action && (
                <Link
                    href={action.href}
                    className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-gray-500 hover:text-ink">
                    {action.label}
                </Link>
            )}
        </div>
    );
}

export function Arrow() {
    return (
        <svg
            className="h-3 w-3 -translate-y-1 text-gray-300 transition-all group-hover:-translate-y-1.5 group-hover:translate-x-0.5 group-hover:text-ink"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true">
            <path
                d="M5 11L11 5M11 5H6M11 5V10"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}
