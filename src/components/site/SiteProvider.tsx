"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import SiteModals, { type Panel } from "@/components/site/SiteModals";

type ModalContextValue = {
    openModal: (panel: Exclude<Panel, null>) => void;
};

const ModalContext = createContext<ModalContextValue | null>(null);

export function useModal() {
    const ctx = useContext(ModalContext);
    if (!ctx) throw new Error("useModal must be used inside SiteProvider");
    return ctx;
}

export default function SiteProvider({ children }: { children: ReactNode }) {
    const [panel, setPanel] = useState<Panel>(null);

    return (
        <ModalContext.Provider value={{ openModal: setPanel }}>
            {children}
            <SiteModals panel={panel} onClose={() => setPanel(null)} />
        </ModalContext.Provider>
    );
}
