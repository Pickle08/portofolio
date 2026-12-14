import type { Metadata } from "next";
import { consulting } from "@/data/content";
import { site } from "@/data/site";
import { PageFooter, PageIntro } from "@/components/site/PageIntro";

export const metadata: Metadata = {
    title: "Consulting",
    description: "Short, practical sessions for teams building on the web.",
};

export default function ConsultingPage() {
    return (
        <div>
            <PageIntro title="consulting">{consulting.intro}</PageIntro>

            <div className="divide-y divide-gray-200 border-y border-gray-200">
                {consulting.points.map((point, index) => (
                    <div key={point.title} className="flex gap-4 py-6">
                        <span className="font-pixel text-sm text-gray-300">
                            0{index + 1}
                        </span>
                        <div>
                            <h2 className="text-[15px] font-semibold text-ink">
                                {point.title}
                            </h2>
                            <p className="mt-1.5 max-w-lg text-[13.5px] leading-relaxed text-gray-500">
                                {point.body}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            <a
                href={`mailto:${site.email}`}
                className="mt-8 inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2.5 text-[13px] font-medium text-bg transition-opacity hover:opacity-80">
                {consulting.cta} ↗
            </a>

            <PageFooter />
        </div>
    );
}
