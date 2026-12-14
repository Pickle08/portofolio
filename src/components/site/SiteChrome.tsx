"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
    BriefcaseBusiness,
    Handshake,
    Mail,
    Menu,
    X,
} from "lucide-react";
import { navGroups, site } from "@/data/site";
import ThemeSwitcher from "@/components/site/ThemeSwitcher";
import SoundToggle from "@/components/site/SoundToggle";
import AskOverlay from "@/components/site/AskOverlay";
import TypingTest from "@/components/site/TypingTest";
import { playSound } from "@/lib/sound";

type Overlay = "ask" | "typing" | null;

const NAV_ICONS: Record<string, React.ReactNode> = {
    collabs: <Handshake className="h-[1.15em] w-[1.15em]" strokeWidth={1.6} />,
    consulting: (
        <BriefcaseBusiness className="h-[1.15em] w-[1.15em]" strokeWidth={1.6} />
    ),
};

function guideKey(icon: string | null) {
    return icon ? `nav-${icon}` : "nav-about";
}

export default function SiteChrome() {
    const [overlay, setOverlay] = useState<Overlay>(null);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [mobileMounted, setMobileMounted] = useState(false);
    const [mobileEntered, setMobileEntered] = useState(false);
    const [modKey, setModKey] = useState("⌘");

    useEffect(() => {
        const isMac = /Mac|iPhone|iPad/.test(
            navigator.platform || navigator.userAgent,
        );
        const id = requestAnimationFrame(() => setModKey(isMac ? "⌘" : "Alt"));
        return () => cancelAnimationFrame(id);
    }, []);

    useEffect(() => {
        const onSubmit = (event: KeyboardEvent) => {
            const mod = event.metaKey || event.altKey;
            if (mod && event.code === "KeyK" && !event.ctrlKey) {
                event.preventDefault();
                setOverlay((value) => {
                    const next = value === "ask" ? null : "ask";
                    playSound(next ? "open" : "close");
                    return next;
                });
                return;
            }
            if (mod && event.code === "KeyJ" && !event.ctrlKey) {
                event.preventDefault();
                setOverlay((value) => {
                    const next = value === "typing" ? null : "typing";
                    playSound(next ? "open" : "close");
                    return next;
                });
                return;
            }
            if (event.key === "Escape") {
                setOverlay(null);
                setMobileOpen(false);
            }
        };
        window.addEventListener("keydown", onSubmit);
        return () => window.removeEventListener("keydown", onSubmit);
    }, []);

    useEffect(() => {
        const locked = overlay !== null || mobileMounted;
        document.documentElement.style.overflow = locked ? "hidden" : "";
        return () => {
            document.documentElement.style.overflow = "";
        };
    }, [overlay, mobileMounted]);

    // Mount first, animate in on the next frame; keep mounted while it fades out.
    useEffect(() => {
        if (mobileOpen) {
            let second = 0;
            const first = requestAnimationFrame(() => {
                setMobileMounted(true);
                second = requestAnimationFrame(() => setMobileEntered(true));
            });
            return () => {
                cancelAnimationFrame(first);
                cancelAnimationFrame(second);
            };
        }
        const hide = window.setTimeout(() => setMobileEntered(false), 0);
        const unmount = window.setTimeout(() => setMobileMounted(false), 340);
        return () => {
            window.clearTimeout(hide);
            window.clearTimeout(unmount);
        };
    }, [mobileOpen]);

    const closeOverlay = () => {
        playSound("close");
        setOverlay(null);
    };

    const openAsk = () => {
        setMobileOpen(false);
        playSound("open");
        setOverlay("ask");
    };

    const openTyping = () => {
        setMobileOpen(false);
        playSound("open");
        setOverlay("typing");
    };

    const navLink = (
        href: string,
        label: string,
        icon: string | null,
    ) => (
        <Link
            key={href}
            href={href}
            data-guide={guideKey(icon)}
            className="relative inline-flex w-fit items-center gap-2.5 text-gray-500 hover:text-ink"
            onClick={() => setMobileOpen(false)}>
            {icon && NAV_ICONS[icon]}
            {label}
        </Link>
    );

    return (
        <>
            {/* Fixed left sidebar (lg+) */}
            <nav
                data-guide="sidebar"
                className="fixed inset-y-0 left-0 z-50 hidden w-56 flex-col border-r border-gray-200 bg-bg px-7 py-8 lg:flex">
                <Link
                    href="/"
                    className="shrink-0 font-pixel text-[15px] leading-none hover:opacity-60">
                    {site.name}
                </Link>

                <div className="no-scrollbar mt-9 flex flex-1 flex-col gap-4 overflow-y-auto font-mono text-[13px]">
                    {navGroups.map((group, groupIndex) => (
                        <div key={groupIndex} className="contents">
                            {groupIndex > 0 && <div className="h-px bg-gray-200" />}
                            <div className="flex flex-col gap-2.5">
                                {group.map((item) =>
                                    navLink(item.href, item.label, item.icon),
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                <button
                    type="button"
                    onClick={openAsk}
                    className="mt-6 inline-flex w-fit items-center gap-2 text-[12px] text-gray-400 hover:text-ink">
                    <span>Ask anything</span>
                    <span className="inline-flex items-center gap-1">
                        <kbd className="rounded border border-gray-300 bg-gray-50 px-1.5 py-0.5 font-mono text-[10px] leading-none text-gray-500">
                            {modKey}
                        </kbd>
                        <span className="font-mono text-[10px] text-gray-400">+</span>
                        <kbd className="rounded border border-gray-300 bg-gray-50 px-1.5 py-0.5 font-mono text-[10px] leading-none text-gray-500">
                            K
                        </kbd>
                    </span>
                </button>

                <button
                    type="button"
                    onClick={openTyping}
                    className="mt-2.5 inline-flex w-fit items-center gap-2 text-[12px] text-gray-400 hover:text-ink">
                    <span>Typing test</span>
                    <span className="inline-flex items-center gap-1">
                        <kbd className="rounded border border-gray-300 bg-gray-50 px-1.5 py-0.5 font-mono text-[10px] leading-none text-gray-500">
                            {modKey}
                        </kbd>
                        <span className="font-mono text-[10px] text-gray-400">+</span>
                        <kbd className="rounded border border-gray-300 bg-gray-50 px-1.5 py-0.5 font-mono text-[10px] leading-none text-gray-500">
                            J
                        </kbd>
                    </span>
                </button>

                <div className="mt-6 shrink-0">
                    <div className="mb-4 flex items-center gap-2">
                        <ThemeSwitcher />
                        <SoundToggle />
                    </div>
                    <p className="text-[12px] leading-relaxed text-gray-400">
                        For work, collabs &amp; everything else, reach me at
                    </p>
                    <a
                        href={`mailto:${site.email}`}
                        data-guide="email"
                        className="mt-1.5 inline-flex w-fit items-center gap-2 font-mono text-[13px] text-ink hover:text-gray-500">
                        <Mail className="h-[1.15em] w-[1.15em]" strokeWidth={1.6} />
                        {site.email}
                    </a>
                </div>
            </nav>

            {/* Mobile top bar */}
            <header className="sticky top-0 z-50 border-b border-gray-200/70 bg-bg/90 backdrop-blur-md lg:hidden">
                <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-3">
                    <Link href="/" className="font-pixel text-[14px]">
                        {site.name}
                    </Link>
                    <button
                        type="button"
                        onClick={() => setMobileOpen(true)}
                        aria-label="Open menu"
                        className="-mr-1 p-1 text-gray-700 hover:text-ink">
                        <Menu className="h-5 w-5" strokeWidth={1.6} />
                    </button>
                </div>
            </header>

            {/* Mobile full-screen menu */}
            {mobileMounted && (
                <div
                    id="mobileNav"
                    className={`fixed inset-0 z-[60] flex flex-col bg-bg lg:hidden ${
                        mobileEntered ? "is-open" : ""
                    }`}>
                    <div className="flex items-center justify-between border-b border-gray-200 px-6 py-3">
                        <Link href="/" className="font-pixel text-[14px]">
                            {site.name}
                        </Link>
                        <button
                            type="button"
                            onClick={() => setMobileOpen(false)}
                            aria-label="Close menu"
                            className="-mr-1 p-1 text-gray-700 hover:text-ink">
                            <X className="h-5 w-5" strokeWidth={1.6} />
                        </button>
                    </div>

                    <div className="flex flex-1 flex-col overflow-y-auto px-7 py-8 font-mono text-[16px]">
                        {navGroups.map((group, groupIndex) => (
                            <div
                                key={groupIndex}
                                className="mnav-group">
                                {groupIndex > 0 && <div className="my-5 h-px bg-gray-200" />}
                                <div className="flex flex-col gap-4">
                                    {group.map((item) => (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            onClick={() => setMobileOpen(false)}
                                            className="relative inline-flex w-fit items-center gap-3 text-gray-700 hover:text-ink">
                                            {item.icon && NAV_ICONS[item.icon]}
                                            {item.label}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        ))}

                        <div className="mnav-group">
                            <div className="my-5 h-px bg-gray-200" />

                            <div className="flex flex-col gap-5">
                                <button
                                    type="button"
                                    onClick={openAsk}
                                    className="inline-flex w-fit items-center gap-2 text-[14px] text-gray-500 hover:text-ink">
                                    <span>ask anything</span>
                                    <span className="inline-flex items-center gap-1">
                                        <kbd className="rounded border border-gray-300 bg-gray-50 px-1.5 py-0.5 text-[10px] leading-none text-gray-500">
                                            {modKey}
                                        </kbd>
                                        <span className="text-[10px] text-gray-400">+</span>
                                        <kbd className="rounded border border-gray-300 bg-gray-50 px-1.5 py-0.5 text-[10px] leading-none text-gray-500">
                                            K
                                        </kbd>
                                    </span>
                                </button>

                                <div>
                                    <div className="mb-4 flex items-center gap-2">
                                        <ThemeSwitcher />
                                        <SoundToggle />
                                    </div>
                                    <p className="text-[12px] leading-relaxed text-gray-400">
                                        For work, collabs &amp; everything else, reach me at
                                    </p>
                                    <a
                                        href={`mailto:${site.email}`}
                                        className="mt-1.5 inline-flex w-fit items-center gap-2 text-[14px] text-ink hover:text-gray-500">
                                        <Mail
                                            className="h-[1.15em] w-[1.15em]"
                                            strokeWidth={1.6}
                                        />
                                        {site.email}
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <AskOverlay open={overlay === "ask"} onClose={closeOverlay} />
            <TypingTest open={overlay === "typing"} onClose={closeOverlay} />
        </>
    );
}
