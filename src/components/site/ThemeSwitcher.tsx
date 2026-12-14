"use client";

import { useEffect, useState } from "react";
import { Monitor, Moon, Sun } from "lucide-react";

type Theme = "system" | "light" | "dark";

const KEY = "theme";

const OPTIONS: { value: Theme; label: string; Icon: typeof Sun }[] = [
    { value: "light", label: "Light", Icon: Sun },
    { value: "dark", label: "Dark", Icon: Moon },
    { value: "system", label: "System", Icon: Monitor },
];

function isDark(theme: Theme) {
    return (
        theme === "dark" ||
        (theme === "system" &&
            typeof window !== "undefined" &&
            window.matchMedia("(prefers-color-scheme: dark)").matches)
    );
}

function apply(theme: Theme) {
    document.documentElement.classList.toggle("dark", isDark(theme));
}

function crossfade(theme: Theme) {
    const root = document.documentElement;
    root.classList.add("theme-anim");
    apply(theme);
    window.setTimeout(() => root.classList.remove("theme-anim"), 520);
}

type ViewTransitionDocument = Document & {
    startViewTransition?: (callback: () => void) => {
        ready: Promise<void>;
        finished: Promise<void>;
    };
};

/**
 * Theme switch with the same behaviour as the reference site: a coordinated
 * colour crossfade, upgraded to a circular reveal from the click position
 * when the browser supports the View Transitions API.
 */
function switchTheme(theme: Theme, event?: React.MouseEvent<HTMLButtonElement>) {
    try {
        localStorage.setItem(KEY, theme);
    } catch {
        /* private mode */
    }

    const root = document.documentElement;
    if (isDark(theme) === root.classList.contains("dark")) {
        apply(theme);
        return;
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as ViewTransitionDocument;

    if (reduce || typeof doc.startViewTransition !== "function") {
        crossfade(theme);
        return;
    }

    const x = event?.clientX ?? window.innerWidth;
    const y = event?.clientY ?? window.innerHeight;
    const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
    );

    const transition = doc.startViewTransition(() => apply(theme));
    transition.ready
        .then(() => {
            root.animate(
                {
                    clipPath: [
                        `circle(0px at ${x}px ${y}px)`,
                        `circle(${radius}px at ${x}px ${y}px)`,
                    ],
                },
                {
                    duration: 540,
                    easing: "cubic-bezier(.32,.08,.24,1)",
                    pseudoElement: "::view-transition-new(root)",
                },
            );
        })
        .catch(() => {
            /* the transition may be skipped */
        });
}

export default function ThemeSwitcher() {
    const [theme, setTheme] = useState<Theme>("system");

    useEffect(() => {
        const read = window.setTimeout(() => {
            try {
                const stored = localStorage.getItem(KEY);
                if (stored === "dark" || stored === "light" || stored === "system") {
                    setTheme(stored);
                    apply(stored);
                }
            } catch {
                /* private mode */
            }
        }, 0);

        const media = window.matchMedia("(prefers-color-scheme: dark)");
        const onChange = () => {
            try {
                if ((localStorage.getItem(KEY) || "system") === "system") {
                    crossfade("system");
                    setTheme("system");
                }
            } catch {
                /* ignore */
            }
        };

        media.addEventListener("change", onChange);
        return () => {
            window.clearTimeout(read);
            media.removeEventListener("change", onChange);
        };
    }, []);

    return (
        <div className="theme-switch" role="group" aria-label="Colour theme">
            {OPTIONS.map(({ value, label, Icon }) => (
                <button
                    key={value}
                    type="button"
                    title={label}
                    aria-label={`${label} theme`}
                    aria-pressed={theme === value}
                    onClick={(event) => {
                        setTheme(value);
                        switchTheme(value, event);
                    }}
                    className={`theme-opt ${theme === value ? "is-active" : ""}`}>
                    <Icon strokeWidth={1.8} />
                </button>
            ))}
        </div>
    );
}
