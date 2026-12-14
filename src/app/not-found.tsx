import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "404 — Page not found",
};

export default function NotFound() {
    return (
        <div className="relative flex min-h-[80vh] flex-col justify-center py-24">
            <div
                aria-hidden="true"
                className="halftone mask-circle pointer-events-none absolute -right-16 top-16 h-56 w-56 opacity-[0.18]"
            />
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gray-400">
                error 404
            </p>
            <h1 className="mt-4 font-pixel text-5xl leading-none sm:text-6xl">
                lost in the dots.
            </h1>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-gray-600">
                This page does not exist — or it moved while you were not looking.
                The rest of the site is still here.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[12px]">
                <Link
                    href="/"
                    className="rounded-full bg-ink px-4 py-2 text-bg transition-opacity hover:opacity-80">
                    back home →
                </Link>
                <Link href="/projects" className="text-gray-500 hover:text-ink">
                    projects
                </Link>
            </div>
        </div>
    );
}
