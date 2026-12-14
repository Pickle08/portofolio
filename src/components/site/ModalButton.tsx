"use client";

import { useModal } from "@/components/site/SiteProvider";
import type { Panel } from "@/components/site/SiteModals";

export default function ModalButton({
    panel,
    className = "",
    children,
}: {
    panel: Exclude<Panel, null>;
    className?: string;
    children: React.ReactNode;
}) {
    const { openModal } = useModal();
    return (
        <button
            type="button"
            onClick={() => openModal(panel)}
            className={className}>
            {children}
        </button>
    );
}
