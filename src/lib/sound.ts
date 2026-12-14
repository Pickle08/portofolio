/**
 * Tiny WebAudio sound engine used by the interface.
 *
 * Nothing is loaded over the network: every sound is synthesised locally, so
 * the toggle works offline and never blocks the first interaction. Sounds are
 * off by default and only start after the visitor opts in.
 */

type Sound = "tap" | "open" | "close" | "success" | "step" | "collision";

const KEY = "sound";
let context: AudioContext | null = null;
let enabled = false;
let lastPlayed = 0;
let lastKind: Sound | null = null;

function canUseAudio() {
    if (typeof window === "undefined") return false;
    return (
        !!window.AudioContext ||
        !!(window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext
    );
}

function ensureContext() {
    if (!canUseAudio()) return null;
    if (!context) {
        const Ctor =
            window.AudioContext ??
            (window as unknown as { webkitAudioContext?: typeof AudioContext })
                .webkitAudioContext;
        if (!Ctor) return null;
        context = new Ctor();
    }
    if (context.state === "suspended") void context.resume();
    return context;
}

export function readSoundPreference() {
    try {
        return localStorage.getItem(KEY) === "on";
    } catch {
        return false;
    }
}

export function setSoundPreference(value: boolean) {
    enabled = value;
    try {
        localStorage.setItem(KEY, value ? "on" : "off");
    } catch {
        /* private mode */
    }
    window.dispatchEvent(
        new CustomEvent("sound-preference", { detail: value }),
    );
}

export function isSoundOn() {
    return enabled;
}

export function initSound() {
    enabled = readSoundPreference();
    return enabled;
}

function tone(
    ctx: AudioContext,
    frequency: number,
    start: number,
    duration: number,
    volume: number,
    type: OscillatorType = "sine",
    endFrequency?: number,
) {
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    if (endFrequency) {
        oscillator.frequency.exponentialRampToValueAtTime(
            Math.max(20, endFrequency),
            start + duration,
        );
    }
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain).connect(ctx.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.02);
}

export function playSound(kind: Sound = "tap") {
    if (!enabled) return;
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const wall = performance.now();
    if (kind === lastKind && wall - lastPlayed < 45) return;
    lastKind = kind;
    lastPlayed = wall;

    switch (kind) {
        case "tap":
            tone(ctx, 520, now, 0.055, 0.035, "triangle", 380);
            break;
        case "open":
            tone(ctx, 420, now, 0.08, 0.045, "sine", 720);
            break;
        case "close":
            tone(ctx, 620, now, 0.08, 0.04, "sine", 320);
            break;
        case "success":
            tone(ctx, 620, now, 0.09, 0.045, "sine", 780);
            tone(ctx, 930, now + 0.07, 0.12, 0.035, "sine", 1120);
            break;
        case "step":
            tone(ctx, 180, now, 0.045, 0.03, "square", 120);
            break;
        case "collision":
            tone(ctx, 140, now, 0.09, 0.035, "square", 70);
            break;
    }
}

/** Play a soft tap for any interactive element that was activated. */
export function attachInterfaceSounds() {
    const onPointer = (event: PointerEvent) => {
        const target = event.target;
        if (!(target instanceof Element)) return;
        const interactive = target.closest(
            'a[href], button, [role="button"], input[type="submit"], summary',
        );
        if (interactive) playSound("tap");
    };
    document.addEventListener("pointerdown", onPointer, { passive: true });
    return () => document.removeEventListener("pointerdown", onPointer);
}
