"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { RotateCcw, X } from "lucide-react";

const WORD_BANK =
    "the be of and a to in he have it that for they with as not on she at by this we you do but from or which one would all will there say who make when can more if no out other so what time up go about than into could state only new year some take come these know see use get like then first any work now may such give over think most even find day also after way many must look before great back through long where much should well people down own just because good each those feel seem how high too place little world very still hand old life tell write become here show house both between need mean call under last right move thing school never same begin while number part turn real leave might want point form off child few small since against ask late home large person end open public follow during without again hold around possible head consider word program problem however lead system set order eye plan run keep face fact group play stand early course change help line".split(
        " ",
    );

const ROWS = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];

type Status = "pending" | "ok" | "bad";

function randomWords(count: number) {
    return Array.from(
        { length: count },
        () => WORD_BANK[Math.floor(Math.random() * WORD_BANK.length)],
    );
}

export default function TypingTest({
    open,
    onClose,
}: {
    open: boolean;
    onClose: () => void;
}) {
    const [words, setWords] = useState<string[]>([]);
    const [input, setInput] = useState("");
    const [startedAt, setStartedAt] = useState<number | null>(null);
    const [now, setNow] = useState(0);
    const [finished, setFinished] = useState(false);
    const [confirmRestart, setConfirmRestart] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    const text = useMemo(() => words.join(" "), [words]);

    const reset = useCallback(() => {
        setWords(randomWords(26));
        setInput("");
        setStartedAt(null);
        setNow(0);
        setFinished(false);
        setConfirmRestart(false);
        requestAnimationFrame(() => inputRef.current?.focus());
    }, []);

    useEffect(() => {
        if (!open) return;
        const id = window.setTimeout(reset, 0);
        return () => window.clearTimeout(id);
    }, [open, reset]);

    useEffect(() => {
        if (!startedAt || finished) return;
        const id = window.setInterval(() => setNow(Date.now()), 120);
        return () => window.clearInterval(id);
    }, [startedAt, finished]);

    const typed = input.length;
    let correct = 0;
    for (let i = 0; i < typed; i++) {
        if (input[i] === text[i]) correct++;
    }

    const elapsed = startedAt ? Math.max((now - startedAt) / 1000, 0.001) : 0;
    const wpm = startedAt ? Math.round(correct / 5 / (elapsed / 60)) : 0;
    const accuracy = typed ? Math.round((correct / typed) * 100) : 100;

    const handleKey = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Escape") {
            // Keep the key from reaching the page-level shortcut handler,
            // which would close the whole overlay instead of cancelling.
            event.stopPropagation();
            if (confirmRestart) {
                setConfirmRestart(false);
            } else {
                onClose();
            }
            return;
        }
        if (event.key === "Tab") {
            event.preventDefault();
            if (startedAt && !finished) setConfirmRestart(true);
            else reset();
            return;
        }
        if (event.key === "Enter" && (confirmRestart || finished)) {
            event.preventDefault();
            reset();
        }
    };

    // Mobile keyboards and IMEs do not always emit useful `keydown` values,
    // so typed text is derived from the input value instead. Desktop input
    // goes through the same path, keeping both in sync.
    const applyValue = (rawValue: string, target: HTMLInputElement) => {
        const nextValue = rawValue.toLowerCase().replace(/[^a-z ]/g, "");

        if (confirmRestart || finished) {
            target.value = input;
            return;
        }

        // Only appends past the current input are accepted; mid-string edits
        // and replacements are ignored so the test stays sequential.
        if (!nextValue.startsWith(input)) {
            if (input.startsWith(nextValue)) {
                setInput(nextValue);
            } else {
                target.value = input;
            }
            return;
        }

        let next = input;
        for (const char of nextValue.slice(input.length)) {
            if (next.length >= text.length) break;
            if (char === " " && next.endsWith(" ")) continue;
            next += char;
        }

        if (next !== input) {
            if (!startedAt) setStartedAt(Date.now());
            if (next.length === text.length) setFinished(true);
            setInput(next);
        } else if (target.value !== input) {
            target.value = input;
        }
    };

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if ((event.nativeEvent as InputEvent).isComposing) return;
        applyValue(event.target.value, event.target);
    };

    // Finish IME compositions (autocorrect, mobile keyboards) that never
    // produce a regular change event after composing.
    const handleCompositionEnd = (
        event: React.CompositionEvent<HTMLInputElement>,
    ) => {
        applyValue(event.currentTarget.value, event.currentTarget);
    };

    const nextChar = text[input.length]?.toLowerCase();
    const activeRow = nextChar && nextChar !== " " ? nextChar : null;

    const restartButton = (
        <button
            type="button"
            onClick={reset}
            className="tt-restart inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-gray-500 hover:text-ink">
            <RotateCcw className="h-3 w-3" strokeWidth={1.7} /> try again
        </button>
    );

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-[110] flex items-center justify-center p-5"
            role="dialog"
            aria-modal="true"
            aria-label="Typing test">
            <button
                type="button"
                aria-label="Close typing test"
                onClick={onClose}
                className="absolute inset-0 cursor-default bg-bg/80 backdrop-blur-xl"
            />

            <div className="reveal relative w-full max-w-2xl">
                <div className="flex items-start justify-between">
                    <div className="flex items-baseline gap-4 font-mono">
                        <div className="text-ink">
                            <span className="text-2xl font-semibold">{wpm}</span>
                            <span className="ml-1 text-[10px] uppercase tracking-wider text-gray-400">
                                wpm
                            </span>
                        </div>
                        <div className="text-ink">
                            <span className="text-2xl font-semibold">{accuracy}</span>
                            <span className="text-[10px] text-gray-400">%</span>
                            <span className="ml-1 text-[10px] uppercase tracking-wider text-gray-400">
                                acc
                            </span>
                        </div>
                        <div className="text-ink">
                            <span className="text-2xl font-semibold">
                                {Math.floor(elapsed)}
                            </span>
                            <span className="ml-1 text-[10px] uppercase tracking-wider text-gray-400">
                                s time
                            </span>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close"
                        className="text-gray-400 hover:text-ink">
                        <X className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                </div>

                <div className="relative mt-8 select-none font-mono text-[19px] leading-[1.9]">
                    <span className="whitespace-pre-wrap break-words text-gray-400">
                        {text.split("").map((char, index) => {
                            let status: Status = "pending";
                            if (index < typed) {
                                status = input[index] === char ? "ok" : "bad";
                            }
                            const isCurrent = index === typed;
                            return (
                                <span
                                    key={index}
                                    className={`type-char ${
                                        status === "ok"
                                            ? "type-ok"
                                            : status === "bad"
                                              ? "type-bad"
                                              : "type-pending"
                                    } ${isCurrent ? "type-current" : ""}`}>
                                    {char}
                                </span>
                            );
                        })}
                    </span>
                    <input
                        ref={inputRef}
                        value={input}
                        onChange={handleChange}
                        onCompositionEnd={handleCompositionEnd}
                        onKeyDown={handleKey}
                        onPaste={(event) => event.preventDefault()}
                        autoFocus
                        autoComplete="off"
                        autoCapitalize="none"
                        autoCorrect="off"
                        spellCheck={false}
                        inputMode="text"
                        aria-label="Typing input"
                        className="absolute inset-0 h-full w-full cursor-text opacity-0"
                    />
                </div>

                <div className="mt-8 hidden select-none sm:block" aria-hidden="true">
                    <div className="mb-1.5 flex justify-center gap-1.5">
                        {ROWS[0].split("").map((key) => (
                            <span
                                key={key}
                                className={`tt-key ${activeRow === key ? "next" : ""}`}>
                                {key}
                            </span>
                        ))}
                    </div>
                    <div className="mb-1.5 flex justify-center gap-1.5">
                        {ROWS[1].split("").map((key) => (
                            <span
                                key={key}
                                className={`tt-key ${activeRow === key ? "next" : ""}`}>
                                {key}
                            </span>
                        ))}
                    </div>
                    <div className="flex justify-center gap-1.5">
                        {ROWS[2].split("").map((key) => (
                            <span
                                key={key}
                                className={`tt-key ${activeRow === key ? "next" : ""}`}>
                                {key}
                            </span>
                        ))}
                        <span
                            className={`tt-key tt-key-space ${nextChar === " " ? "next" : ""}`}>
                            space
                        </span>
                    </div>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-gray-200 pt-4 font-mono text-[11px] uppercase tracking-wider text-gray-400">
                    <span>
                        {confirmRestart
                            ? "restart test? ↵ to confirm · esc cancel"
                            : "tab restart · esc close"}
                    </span>
                    {(finished || startedAt) && restartButton}
                </div>

                {finished && (
                    <div className="reveal absolute inset-0 -m-4 flex flex-col items-center justify-center rounded-2xl bg-bg/92 text-center backdrop-blur-sm">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-gray-400">
                            words per minute
                        </p>
                        <p className="mt-2 font-pixel text-6xl leading-none">
                            {wpm}
                            <span className="text-2xl text-gray-300"> wpm</span>
                        </p>
                        <div className="mt-5 flex gap-6 font-mono text-[12px] text-gray-500">
                            <span>
                                <b className="text-ink">{accuracy}%</b> accuracy
                            </span>
                            <span>
                                <b className="text-ink">{typed}</b> typed
                            </span>
                            <span>
                                <b className="text-ink">{elapsed.toFixed(1)}s</b> time
                            </span>
                        </div>
                        <div className="mt-6">{restartButton}</div>
                    </div>
                )}
            </div>
        </div>
    );
}
