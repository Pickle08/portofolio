"use client";

import { useEffect, useRef } from "react";
import { site } from "@/data/site";

type Point = { x: number; y: number };
type Waiter = { at: number; done: () => void };
type Step = {
    els?: () => Element[];
    at?: "above" | "below";
    free?: boolean;
    reveal?: boolean;
    text: string;
};

/**
 * A hand-drawn cursor that introduces the site the first time someone visits,
 * then offers a small "take the tour again" pill. Pure DOM so it can measure
 * real elements, which keeps it accurate while the page scrolls.
 */
export default function GuideTour() {
    const cursorRef = useRef<HTMLDivElement>(null);
    const promptRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const root = cursorRef.current;
        const prompt = promptRef.current;
        if (!root || !prompt) return;

        const desktop = window.matchMedia(
            "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        );
        if (!desktop.matches) return;

        const store = {
            get(key: string) {
                try {
                    return sessionStorage.getItem(key);
                } catch {
                    return null;
                }
            },
            set(key: string, value: string) {
                try {
                    sessionStorage.setItem(key, value);
                } catch {
                    /* ignore */
                }
            },
        };

        const tag = root.querySelector<HTMLElement>(".gc-tag");
        const name = root.querySelector<HTMLElement>(".gc-name");
        const clip = root.querySelector<HTMLElement>(".gc-clip");
        const inner = root.querySelector<HTMLElement>("[data-gc-text]");
        const measure = root.querySelector<HTMLElement>("[data-gc-measure]");
        const caret = root.querySelector<HTMLElement>(".gc-caret");
        const sidebar = document.querySelector<HTMLElement>('[data-guide="sidebar"]');
        if (!tag || !name || !clip || !inner || !measure || !caret) return;

        const graphemes =
            "Segmenter" in Intl
                ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
                : null;

        const hooks = (key: string) =>
            Array.from(document.querySelectorAll(`[data-guide="${key}"]`));
        const within = (key: string, selector: string) =>
            hooks(key).flatMap((el) =>
                Array.from(el.querySelectorAll(selector)),
            );
        const clamp = (value: number, min: number, max: number) =>
            Math.min(Math.max(value, min), max);
        const rand = (min: number, max: number) =>
            min + Math.random() * (max - min);

        const steps: Step[] = [
            {
                els: () => hooks("name"),
                at: "above",
                free: true,
                text: `Hi! I'm ${site.shortName}, welcome to my website! 👋`,
            },
            {
                els: () => within("socials", "a"),
                at: "below",
                text: "Here are my social links.",
            },
            {
                els: () => within("stats", "a, button"),
                at: "below",
                text: "Click these for my community and projects.",
            },
            {
                els: () => hooks("nav-collabs"),
                text: "The kinds of projects I like to work on.",
            },
            {
                els: () => hooks("nav-consulting"),
                text: "Need something built? Start here.",
            },
            {
                els: () => hooks("nav-about"),
                text: "And the full story: projects, experience, stack and more.",
            },
            {
                els: () => hooks("email"),
                text: "Here's my email.",
            },
            {
                free: true,
                text: "That's the tour. Scroll around and enjoy your stay! ✌️",
            },
        ];

        // Everything runs off one rAF loop so the tour pauses with the tab.
        const goal = { x: 0, y: 0 };
        const shown = { x: 0, y: 0, vx: 0, vy: 0 };
        const SPRING = 190;
        const DAMPING = 2 * Math.sqrt(SPRING) * 0.82;
        const waiters: Waiter[] = [];
        let clock = 0;
        let last = 0;
        let running = false;
        let away = false;
        let move:
            | {
                  from: Point;
                  to: () => Point;
                  t0: number;
                  dur: number;
                  skew: number;
                  nx: number;
                  ny: number;
                  b1: number;
                  b2: number;
                  done: () => void;
              }
            | null = null;
        let rest: (() => Point) | null = null;
        let hovered: Element | null = null;
        let typing = false;
        let tremor = 1;
        let frameId = 0;
        let cancelled = false;

        function isAway() {
            return !desktop.matches || !!document.querySelector('[role="dialog"]');
        }

        function frame(now: number) {
            if (!running || cancelled) return;
            const dt = Math.min(now - last, 50);
            last = now;
            const nowAway = isAway();
            if (nowAway !== away) {
                away = nowAway;
                root!.classList.toggle("is-away", away);
                if (!desktop.matches) {
                    (
                        window as unknown as {
                            profileGaze?: { release?: () => void };
                        }
                    ).profileGaze?.release?.();
                }
            }
            if (!away) {
                clock += dt;
                if (move) {
                    const p = Math.min((clock - move.t0) / move.dur, 1);
                    const u = Math.pow(p, move.skew);
                    const e = u * u * u * (u * (u * 6 - 15) + 10);
                    const to = move.to();
                    const side =
                        3 * (1 - e) * (1 - e) * e * move.b1 +
                        3 * (1 - e) * e * e * move.b2;
                    goal.x = move.from.x + (to.x - move.from.x) * e + move.nx * side;
                    goal.y = move.from.y + (to.y - move.from.y) * e + move.ny * side;
                    if (p === 1) {
                        const { done } = move;
                        rest = move.to;
                        move = null;
                        done();
                    }
                } else if (rest) {
                    const to = rest();
                    goal.x = to.x;
                    goal.y = to.y;
                }

                const hops = Math.ceil(dt / 12);
                const h = dt / hops / 1000;
                for (let i = 0; i < hops; i++) {
                    shown.vx +=
                        (SPRING * (goal.x - shown.x) - DAMPING * shown.vx) * h;
                    shown.vy +=
                        (SPRING * (goal.y - shown.y) - DAMPING * shown.vy) * h;
                    shown.x += shown.vx * h;
                    shown.y += shown.vy * h;
                }

                tremor += ((typing ? 0 : 1) - tremor) * Math.min(dt / 280, 1);
                const x =
                    shown.x +
                    (Math.sin(clock / 830 + 1.3) * 1.5 +
                        Math.sin(clock / 310 + 4.1) * 0.6 +
                        Math.sin(clock / 127) * 0.22) *
                        tremor;
                const y =
                    shown.y +
                    (Math.cos(clock / 1010 + 0.4) * 1.3 +
                        Math.sin(clock / 370 + 2.2) * 0.55 +
                        Math.cos(clock / 141 + 5) * 0.2) *
                        tremor;
                root!.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(
                    2,
                )}px,0)`;
                (
                    window as unknown as {
                        profileGaze?: { look?: (x: number, y: number) => void };
                    }
                ).profileGaze?.look?.(x, y);

                for (let i = waiters.length - 1; i >= 0; i--) {
                    if (waiters[i].at <= clock) waiters.splice(i, 1)[0].done();
                }
            }
            frameId = requestAnimationFrame(frame);
        }

        const wait = (ms: number) =>
            new Promise<void>((done) => waiters.push({ at: clock + ms, done }));

        function glide(to: () => Point, dur: number) {
            return new Promise<void>((done) => {
                const from = { x: goal.x, y: goal.y };
                const target = to();
                const dx = target.x - from.x;
                const dy = target.y - from.y;
                const dist = Math.hypot(dx, dy) || 1;
                const b1 =
                    Math.min(dist * rand(0.08, 0.28), 64) *
                    (Math.random() < 0.5 ? -1 : 1);
                const b2 =
                    Math.random() < 0.3
                        ? -b1 * rand(0.3, 0.8)
                        : b1 * rand(0.4, 1.1);
                move = {
                    from,
                    to,
                    t0: clock,
                    dur,
                    skew: rand(0.72, 0.94),
                    nx: -dy / dist,
                    ny: dx / dist,
                    b1,
                    b2,
                    done,
                };
            });
        }

        async function moveTo(to: () => Point, opts: { direct?: boolean; dur?: number } = {}) {
            const off = { x: rand(-2.5, 2.5), y: rand(-1.5, 1.5) };
            const aim = opts.direct
                ? to
                : () => {
                      const t = to();
                      return { x: t.x + off.x, y: t.y + off.y };
                  };
            const target = aim();
            const dx = target.x - goal.x;
            const dy = target.y - goal.y;
            const dist = Math.hypot(dx, dy) || 1;
            const dur =
                (opts.dur || clamp(210 + Math.sqrt(dist) * 25, 330, 1000)) *
                rand(0.88, 1.15);
            const roll = Math.random();
            if (opts.direct || dist < 160 || roll > 0.65) {
                return glide(aim, dur);
            }

            const miss =
                clamp(dist * rand(0.025, 0.06), 5, 22) *
                (roll < 0.4 ? 1 : -1);
            const drift = rand(-0.5, 0.5) * miss;
            const ox = (dx / dist) * miss - (dy / dist) * drift;
            const oy = (dy / dist) * miss + (dx / dist) * drift;
            await glide(
                () => {
                    const t = aim();
                    return { x: t.x + ox, y: t.y + oy };
                },
                dur,
            );
            await wait(rand(40, 110));
            await glide(aim, rand(140, 230));
        }

        function visible(el: Element) {
            const r = el.getBoundingClientRect();
            if (!r.width || r.top < 0 || r.bottom > window.innerHeight) {
                return false;
            }
            const scroller = el.closest(".overflow-y-auto");
            if (!scroller) return true;
            const s = scroller.getBoundingClientRect();
            return r.top >= s.top && r.bottom <= s.bottom;
        }

        function anchor(el: Element, at?: "above" | "below") {
            return () => {
                const r = el.getBoundingClientRect();
                if (at === "above") {
                    return { x: r.left + 6, y: r.top - 24 };
                }
                if (at === "below") {
                    return { x: r.left + r.width / 2, y: r.bottom + 2 };
                }
                return { x: r.right + 5, y: r.top + r.height / 2 };
            };
        }

        function openSpace(fx: number, fy: number) {
            const left = sidebar ? sidebar.getBoundingClientRect().right : 0;
            const point = {
                x: left + (window.innerWidth - left) * fx,
                y: window.innerHeight * fy,
            };
            return () => point;
        }

        function setHover(el: Element | null) {
            if (hovered) hovered.classList.remove("gc-hover");
            hovered = el;
            if (hovered) hovered.classList.add("gc-hover");
        }

        function compose(text: string) {
            const parts = graphemes
                ? Array.from(graphemes.segment(text), (s) => s.segment)
                : Array.from(text);
            const chars = parts.map((part) => {
                const span = document.createElement("span");
                span.className = "gc-ch";
                span.textContent = part;
                return span;
            });
            measure!.replaceChildren(...chars);
            const boxes = chars.map((span) => ({
                right: span.offsetLeft + span.offsetWidth,
                top: span.offsetTop,
                bottom: span.offsetTop + span.offsetHeight,
            }));
            return {
                parts,
                chars,
                boxes,
                width: Math.ceil(measure!.getBoundingClientRect().width),
                height: measure!.offsetHeight,
            };
        }

        function place(
            point: Point,
            layout: { width: number; height: number },
            prefer?: "above" | "below",
        ) {
            const w = Math.max(name!.offsetWidth, layout.width) + 22;
            const h = name!.offsetHeight + layout.height + 10;
            const fitsBelow = point.y + 19 + h + 10 <= window.innerHeight;
            const fitsAbove = point.y - h - 10 >= 0;
            root!.classList.toggle(
                "is-up",
                fitsAbove && (prefer === "above" || !fitsBelow),
            );
            root!.classList.toggle(
                "is-left",
                point.x + 16 + w + 10 > window.innerWidth,
            );
        }

        async function type(layout: ReturnType<typeof compose>) {
            inner!.style.width = `${layout.width}px`;
            inner!.replaceChildren(...layout.chars, caret!);
            tag!.classList.add("is-talking", "is-typing");
            typing = true;
            const pace = rand(0.85, 1.25);
            let width = 0;
            for (let i = 0; i < layout.chars.length; i++) {
                if (cancelled) return;
                const box = layout.boxes[i];
                const part = layout.parts[i];
                layout.chars[i].classList.add("is-on");
                width = Math.max(width, box.right);
                clip!.style.width = `${Math.ceil(width) + 2}px`;
                clip!.style.height = `${box.bottom}px`;
                caret!.style.transform = `translate(${box.right}px,${box.top}px)`;
                let pause = rand(7, 20) * pace;
                if (/[.!?]/.test(part)) pause = rand(80, 150);
                else if (/[,:]/.test(part)) pause = rand(45, 90);
                else if (part === " " && Math.random() < 0.12) {
                    pause += rand(60, 150);
                } else if (Math.random() < 0.07) pause += rand(30, 80);
                await wait(pause);
            }
            typing = false;
            tag!.classList.remove("is-typing");
        }

        function hush() {
            clip!.style.width = "0px";
            clip!.style.height = "0px";
            tag!.classList.remove("is-talking", "is-typing");
        }

        async function say(step: Step) {
            if (cancelled) return;
            if (step.reveal) {
                const target = step.els?.()[0];
                if (target && !visible(target)) {
                    const still = window.matchMedia(
                        "(prefers-reduced-motion: reduce)",
                    ).matches;
                    target.scrollIntoView({
                        behavior: still ? "auto" : "smooth",
                        block: "center",
                    });
                    await wait(still ? 80 : 750);
                }
            }
            const els = step.els ? step.els().filter(visible) : [];
            if (!els.length && !step.free) return;
            const points = els.length
                ? els.map((el) => anchor(el, step.at))
                : [openSpace(rand(0.44, 0.56), rand(0.4, 0.5))];
            const layout = compose(step.text);
            hush();
            place(points[0](), layout, els.length ? step.at : undefined);
            setHover(els[0] ?? null);
            await moveTo(points[0]);
            await wait(rand(60, 140));
            await type(layout);
            if (points.length > 1) {
                await wait(rand(550, 800));
                for (let i = 1; i < points.length; i++) {
                    if (cancelled) return;
                    await wait(rand(90, 190));
                    setHover(els[i]);
                    await moveTo(points[i], { dur: rand(240, 340) });
                }
                await wait(rand(550, 750));
            } else {
                await wait(
                    (850 + layout.chars.length * 20) * rand(0.95, 1.15),
                );
            }
            setHover(null);
        }

        function showPrompt() {
            if (store.get("guideTourPrompt") !== "off") {
                prompt!.classList.add("is-on");
            }
        }

        const onReplay = () => {
            prompt!.classList.remove("is-on");
            start();
        };
        const onDismiss = () => {
            prompt!.classList.remove("is-on");
            store.set("guideTourPrompt", "off");
        };
        const replayButton = prompt.querySelector("[data-guide-replay]");
        const dismissButton = prompt.querySelector("[data-guide-dismiss]");
        replayButton?.addEventListener("click", onReplay);
        dismissButton?.addEventListener("click", onDismiss);

        async function run() {
            await wait(500);
            if (cancelled) return;
            root!.classList.add("is-here");
            store.set("guideTourSeen", "1");
            for (const step of steps) {
                if (cancelled) return;
                await say(step);
            }

            hush();
            await wait(rand(300, 500));
            if (cancelled) return;
            const exit = {
                x: window.innerWidth + 90,
                y: window.innerHeight * rand(0.18, 0.42),
            };
            await moveTo(() => exit, { direct: true });
            root!.classList.remove("is-here");
            await wait(500);
            if (cancelled) return;
            running = false;
            (
                window as unknown as {
                    profileGaze?: { release?: () => void };
                }
            ).profileGaze?.release?.();
            showPrompt();
        }

        function start() {
            if (running || cancelled) return;
            running = true;
            move = rest = null;
            goal.x = shown.x = window.innerWidth + 40;
            goal.y = shown.y = window.innerHeight * rand(0.5, 0.7);
            shown.vx = shown.vy = 0;
            root!.classList.remove("is-up", "is-left");
            root!.style.transform = `translate3d(${goal.x}px,${goal.y}px,0)`;
            frameId = requestAnimationFrame((now) => {
                last = now;
                frame(now);
            });
            void run();
        }

        if (
            store.get("guideTourSeen") !== "1" ||
            new URLSearchParams(window.location.search).has("tour")
        ) {
            start();
        } else {
            showPrompt();
        }

        return () => {
            cancelled = true;
            running = false;
            cancelAnimationFrame(frameId);
            replayButton?.removeEventListener("click", onReplay);
            dismissButton?.removeEventListener("click", onDismiss);
            setHover(null);
            root.classList.remove("is-here", "is-away", "is-up", "is-left");
            prompt.classList.remove("is-on");
            waiters.length = 0;
        };
    }, []);

    return (
        <>
            <div id="guideCursor" ref={cursorRef} aria-hidden="true">
                <svg className="gc-arrow" viewBox="0 0 24 24" fill="none">
                    <path
                        className="gc-rim"
                        d="M5.5 5.5l3.9 11.7 2.2-5.6 5.6-2.2-11.7-3.9z"
                    />
                    <path
                        className="gc-body"
                        d="M5.5 5.5l3.9 11.7 2.2-5.6 5.6-2.2-11.7-3.9z"
                    />
                </svg>
                <div className="gc-tag">
                    <span className="gc-name">{site.shortName}</span>
                    <div className="gc-clip">
                        <div className="gc-text" data-gc-text />
                    </div>
                    <div className="gc-text gc-measure" data-gc-measure />
                    <span className="gc-caret" />
                </div>
            </div>

            <div id="guidePrompt" ref={promptRef}>
                <button type="button" className="gp-replay" data-guide-replay>
                    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path
                            d="M13 8a5 5 0 11-1.6-3.7M13 2.5v2.6h-2.6"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                    take the tour again
                </button>
                <button
                    type="button"
                    className="gp-dismiss"
                    data-guide-dismiss
                    aria-label="Dismiss">
                    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path
                            d="M4 4l8 8M12 4l-8 8"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                        />
                    </svg>
                </button>
            </div>
        </>
    );
}
