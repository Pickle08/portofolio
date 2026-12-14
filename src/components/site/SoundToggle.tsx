"use client";

import { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import {
    attachInterfaceSounds,
    initSound,
    playSound,
    setSoundPreference,
} from "@/lib/sound";

/**
 * Enables the small interface sounds. The preference persists and the button
 * mirrors the reference site's sound toggle (muted by default).
 */
export default function SoundToggle() {
    const [on, setOn] = useState(false);

    useEffect(() => {
        const initial = initSound();
        const frame = requestAnimationFrame(() => setOn(initial));

        const detach = attachInterfaceSounds();
        const onChange = (event: Event) => {
            setOn(Boolean((event as CustomEvent<boolean>).detail));
        };
        window.addEventListener("sound-preference", onChange);
        return () => {
            cancelAnimationFrame(frame);
            detach();
            window.removeEventListener("sound-preference", onChange);
        };
    }, []);

    const toggle = () => {
        const next = !on;
        setSoundPreference(next);
        if (next) playSound("success");
    };

    return (
        <button
            type="button"
            onClick={toggle}
            data-sound-toggle
            aria-pressed={on}
            aria-label={on ? "Mute interface sounds" : "Enable interface sounds"}
            title={on ? "Sounds on" : "Sounds off"}
            className={`inline-flex h-[30px] w-[30px] items-center justify-center rounded-full border transition-colors ${
                on
                    ? "border-gray-300 bg-gray-100 text-ink dark:border-gray-700 dark:bg-gray-800"
                    : "border-gray-200 text-gray-400 hover:text-ink"
            }`}>
            {on ? (
                <Volume2 className="h-3.5 w-3.5" strokeWidth={1.7} />
            ) : (
                <VolumeX className="h-3.5 w-3.5" strokeWidth={1.7} />
            )}
        </button>
    );
}
