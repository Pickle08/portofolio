"use client";

import { useEffect, useRef, useState } from "react";

type Phase = "idle" | "busy" | "reveal";

function detectBrowser(ua: string) {
    if (/Edg\//.test(ua)) return "Edge";
    if (/OPR\//.test(ua)) return "Opera";
    if (/Firefox\//.test(ua)) return "Firefox";
    if (/Chrome\//.test(ua)) return "Chrome";
    if (/Safari\//.test(ua) && /Version\//.test(ua)) return "Safari";
    return "your browser";
}

function detectOS(ua: string) {
    if (/Windows/.test(ua)) return "Windows";
    if (/iPhone|iPad|iPod/.test(ua)) return "iOS";
    if (/Mac OS X/.test(ua)) return "macOS";
    if (/Android/.test(ua)) return "Android";
    if (/Linux/.test(ua)) return "Linux";
    return "your device";
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default function AskOverlay({
    open,
    onClose,
}: {
    open: boolean;
    onClose: () => void;
}) {
    const [query, setQuery] = useState("");
    const [phase, setPhase] = useState<Phase>("idle");
    const [title, setTitle] = useState("what do you want to ask?");
    const [lines, setLines] = useState<string[]>([]);
    const [shimmer, setShimmer] = useState(false);
    const runId = useRef(0);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (!open) return;
        runId.current++;
        const id = window.setTimeout(() => {
            setQuery("");
            setPhase("idle");
            setTitle("what do you want to ask?");
            setLines([]);
            setShimmer(false);
            inputRef.current?.focus();
        }, 0);
        return () => window.clearTimeout(id);
    }, [open]);

    const submit = async () => {
        const text = query.trim();
        if (!text || phase !== "idle") return;

        const myRun = ++runId.current;
        setPhase("busy");
        setShimmer(true);

        setTitle("thinking...");
        await sleep(1200);
        if (runId.current !== myRun) return;
        setTitle("analyzing...");
        await sleep(1000);
        if (runId.current !== myRun) return;

        const ua = navigator.userAgent;
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "—";
        const time = new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
        });
        const revealed = [
            `you're on ${detectOS(ua)} browsing with ${detectBrowser(ua)}`,
            `your screen is ${window.screen.width}×${window.screen.height}`,
            `it's around ${time} where you are · ${tz}`,
        ];

        setShimmer(false);
        setPhase("reveal");
        setTitle("before i answer");
        for (const line of revealed) {
            if (runId.current !== myRun) return;
            setLines((prev) => [...prev, line]);
            await sleep(1100);
        }
        if (runId.current !== myRun) return;

        setTitle("the honest answer");
        setLines((prev) => [
            ...prev,
            "this portfolio is static, so i can't actually think.",
            "try the projects, or just email me instead.",
        ]);
        await sleep(4200);
        if (runId.current !== myRun) return;

        runId.current++;
        setPhase("idle");
        setTitle("what do you want to ask?");
        setQuery("");
        setLines([]);
        inputRef.current?.focus();
    };

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-[110] flex items-center justify-start p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Ask anything">
            <button
                type="button"
                aria-label="Close"
                onClick={onClose}
                className="absolute inset-0 cursor-default bg-gray-50/80 backdrop-blur-xl dark:bg-bg/85"
            />

            <div
                className="reveal relative z-10 flex w-full max-w-3xl flex-col items-start gap-6 pl-[clamp(0.5rem,9vw,8rem)]"
                onClick={() => phase === "idle" && inputRef.current?.focus()}>
                {query.trim() && (
                    <div className="ask-bubble">{query.trim()}</div>
                )}

                <div className="flex items-center gap-2">
                    {shimmer && <span className="loader" aria-hidden="true" />}
                    <h2
                        className={`font-pixel text-[clamp(1.4rem,4.2vw,2.4rem)] leading-[1.15] lowercase ${
                            shimmer ? "ask-shimmer" : ""
                        }`}>
                        {title}
                    </h2>
                </div>

                {lines.length > 0 && (
                    <div className="space-y-2">
                        {lines.map((line) => (
                            <p
                                key={line}
                                className="ask-reveal-item max-w-xl font-pixel text-[clamp(0.95rem,2.5vw,1.15rem)] leading-relaxed text-gray-600">
                                {line}
                            </p>
                        ))}
                    </div>
                )}

                {phase === "idle" && (
                    <div className="inline-flex min-h-10 max-w-[90vw] items-center font-mono text-[clamp(1.05rem,3vw,1.5rem)] text-gray-500">
                        <span className="whitespace-pre-wrap break-words">{query}</span>
                        <span className="ask-caret" />
                        <input
                            ref={inputRef}
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                            onKeyDown={(event) => {
                                if (event.key === "Enter") {
                                    event.preventDefault();
                                    void submit();
                                }
                            }}
                            autoFocus
                            autoComplete="off"
                            spellCheck={false}
                            aria-label="Type your question"
                            className="sr-only"
                        />
                    </div>
                )}

                {phase === "reveal" && (
                    <p className="font-mono text-[11px] uppercase tracking-wider text-gray-400">
                        none of this needed your permission
                    </p>
                )}
            </div>
        </div>
    );
}
