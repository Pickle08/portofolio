"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";

const GAZE = ["n", "ne", "e", "se", "s", "sw", "w", "nw"] as const;
type Gaze = (typeof GAZE)[number] | "center";

type GazeApi = {
    look?: (x: number, y: number) => void;
    release?: () => void;
};

declare global {
    interface Window {
        profileGaze?: GazeApi;
    }
}

/**
 * Portrait card. When `site.photo` is configured it shows the real photo; when
 * `site.gazeBase` is configured it swaps between eight pre-rendered gaze images
 * as the pointer moves (the guide cursor also drives it through
 * `window.profileGaze`). Otherwise it keeps the numbered placeholder.
 */
export default function Avatar({
    initials = "AD",
    className = "",
}: {
    initials?: string;
    className?: string;
}) {
    const photo = site.photo;
    const gazeBase = site.gazeBase;
    const frameRef = useRef<HTMLDivElement>(null);
    const [gaze, setGaze] = useState<Gaze>("center");

    useEffect(() => {
        if (!gazeBase) return;
        const frame = frameRef.current;
        if (!frame) return;

        // Preload every gaze so swapping is instant.
        for (const dir of ["center", ...GAZE]) {
            const img = new Image();
            img.src = `${gazeBase}/${dir}.webp`;
        }

        let lastAim = 0;

        const aim = (x: number, y: number) => {
            const now = performance.now();
            // The guide cursor calls this every animation frame; throttle layout reads.
            if (now - lastAim < 70) return;
            lastAim = now;
            const rect = frame.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            const dx = x - cx;
            const dy = y - cy;
            // Looking roughly at the face reads as "center".
            if (Math.hypot(dx, dy) < rect.width * 0.16) {
                setGaze("center");
                return;
            }
            const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
            const index = Math.round((angle + 90) / 45 + 8) % 8;
            setGaze(GAZE[index]);
        };

        const onPointer = (event: PointerEvent) => aim(event.clientX, event.clientY);
        const release = () => setGaze("center");

        window.addEventListener("pointermove", onPointer, { passive: true });
        window.addEventListener("blur", release);
        window.profileGaze = { look: aim, release };

        return () => {
            window.removeEventListener("pointermove", onPointer);
            window.removeEventListener("blur", release);
            if (window.profileGaze?.look === aim) delete window.profileGaze;
            release();
        };
    }, [gazeBase]);

    const src = gazeBase ? `${gazeBase}/${gaze}.webp` : photo;

    return (
        <div
            ref={frameRef}
            className={`relative aspect-square w-full overflow-hidden rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-100 via-gray-50 to-gray-200 ${className}`}
            role="img"
            aria-label={photo ? `${site.name} portrait` : "Portrait placeholder"}>
            {src ? (
                <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={src}
                        alt=""
                        draggable={false}
                        className="photo-dissolve absolute inset-0 h-full w-full select-none object-cover"
                    />
                    <div className="halftone-white pointer-events-none absolute inset-x-0 bottom-0 h-1/3 opacity-30" />
                </>
            ) : (
                <>
                    <div className="halftone mask-circle absolute inset-0 opacity-25" />
                    <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gray-300/60" />
                    <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-gray-300/60" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="font-pixel text-[6.5rem] leading-none tracking-tight text-ink/80 select-none">
                            {initials}
                        </span>
                    </div>
                </>
            )}

            <div
                className={`absolute inset-x-4 bottom-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.22em] text-gray-500 ${
                    src ? "mix-blend-luminosity" : ""
                }`}>
                <span>portfolio</span>
                <span>2026</span>
            </div>
            <div className="absolute right-3 top-3 h-2 w-2 rounded-full bg-emerald-500 pulse-dot" />
        </div>
    );
}
