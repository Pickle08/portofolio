"use client";

import { useEffect, useState } from "react";
import { Check, Copy, X } from "lucide-react";
import { site } from "@/data/site";
import { community, hackathons } from "@/data/content";

export type Panel = "email" | "community" | "hackathons" | null;

export default function SiteModals({
    panel,
    onClose,
}: {
    panel: Panel;
    onClose: () => void;
}) {
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (!panel) return;
        const resetCopied = window.setTimeout(() => setCopied(false), 0);
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", onKey);
        return () => {
            window.clearTimeout(resetCopied);
            window.removeEventListener("keydown", onKey);
        };
    }, [panel, onClose]);

    if (!panel) return null;

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(site.email);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
        } catch {
            /* clipboard unavailable — the address is still visible */
        }
    };

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-5"
            role="dialog"
            aria-modal="true">
            <button
                type="button"
                aria-label="Close"
                onClick={onClose}
                className="absolute inset-0 cursor-default bg-ink/30 backdrop-blur-md"
            />

            <div className="reveal relative w-full max-w-sm rounded-2xl border border-gray-200 bg-bg p-7 shadow-[0_40px_90px_-20px_rgba(0,0,0,0.35)]">
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close"
                    className="absolute right-4 top-4 text-gray-400 hover:text-ink">
                    <X className="h-4 w-4" strokeWidth={1.5} />
                </button>

                {panel === "email" && (
                    <>
                        <p className="font-mono text-[11px] uppercase tracking-wider text-gray-400">
                            Get in touch
                        </p>
                        <h2 className="mt-3 font-pixel text-xl leading-none">
                            say hello
                        </h2>
                        <p className="mt-3 text-[14px] leading-relaxed text-gray-600">
                            For work, collabs, or just to say hi — drop me a
                            line.
                        </p>
                        <div className="mt-5 flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 p-1.5 dark:bg-gray-900">
                            <span className="flex-1 truncate px-2 font-mono text-[13px] text-ink">
                                {site.email}
                            </span>
                            <button
                                type="button"
                                onClick={copyEmail}
                                className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-ink px-3 py-1.5 text-[12px] font-medium text-bg transition-opacity hover:opacity-80">
                                {copied ? (
                                    <Check className="h-3 w-3" />
                                ) : (
                                    <Copy className="h-3 w-3" />
                                )}
                                {copied ? "Copied" : "Copy"}
                            </button>
                        </div>
                        <a
                            href={`mailto:${site.email}`}
                            className="mt-3 block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-center text-sm font-medium text-ink hover:border-ink">
                            Open mail app
                        </a>
                    </>
                )}

                {panel === "community" && (
                    <>
                        <p className="font-mono text-[11px] uppercase tracking-wider text-gray-400">
                            Community
                        </p>
                        <p className="mt-3 text-[14px] leading-relaxed text-gray-600">
                            {community.description}
                        </p>

                        <div className="mt-5 space-y-2">
                            {community.channels.map((channel) => (
                                <a
                                    key={channel.label}
                                    href={channel.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex items-center justify-between gap-3 rounded-lg border border-gray-200 px-3.5 py-2.5 hover:border-ink">
                                    <span className="text-[14px] font-medium text-ink">
                                        {channel.label}
                                    </span>
                                    <span className="flex items-center gap-1.5 font-mono text-[12px] text-gray-400 group-hover:text-ink">
                                        {channel.handle} ↗
                                    </span>
                                </a>
                            ))}
                        </div>

                        <p className="mb-3 mt-6 font-mono text-[11px] uppercase tracking-wider text-gray-400">
                            Founded
                        </p>
                        <a
                            href={community.founded.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group mt-1 block rounded-xl border border-ink bg-ink p-4 text-bg transition-opacity hover:opacity-90">
                            <div className="flex items-center justify-between gap-3">
                                <span className="font-mono text-[10px] uppercase tracking-wider opacity-60">
                                    {community.founded.label}
                                </span>
                                <span className="opacity-60 group-hover:opacity-100">
                                    ↗
                                </span>
                            </div>
                            <h3 className="mt-3 text-[16px] font-semibold">
                                {community.founded.title}
                            </h3>
                            <span className="mt-1.5 block font-mono text-[12px] opacity-60 group-hover:opacity-100">
                                {community.founded.subtitle}
                            </span>
                        </a>
                    </>
                )}

                {panel === "hackathons" && hackathons.length > 0 && (
                    <>
                        <div className="flex items-baseline justify-between gap-3">
                            <div>
                                <p className="font-mono text-[11px] uppercase tracking-wider text-gray-400">
                                    Hackathons
                                </p>
                                <h2 className="mt-3 font-pixel text-2xl leading-none">
                                    {hackathons.length}
                                    <span className="text-gray-300">x</span>{" "}
                                    joined
                                </h2>
                            </div>
                            <span className="font-mono text-[11px] uppercase tracking-wider text-gray-400">
                                Selected
                            </span>
                        </div>

                        <div className="mt-6 divide-y divide-gray-200 border-y border-gray-200">
                            {hackathons.map((item) => (
                                <div
                                    key={item.name}
                                    className="flex items-baseline justify-between gap-4 py-3">
                                    <div className="min-w-0">
                                        <p className="truncate text-[14px] font-medium text-ink">
                                            {item.name}
                                        </p>
                                        <p className="mt-0.5 truncate font-mono text-[11px] text-gray-500">
                                            {item.org}
                                        </p>
                                    </div>
                                    <div className="shrink-0 text-right">
                                        <p className="font-mono text-[10px] uppercase tracking-wider text-gray-400">
                                            {item.year}
                                        </p>
                                        <p className="mt-0.5 text-[12px] text-gray-600">
                                            {item.result}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
