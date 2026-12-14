import { cacheLife } from "next/cache";

export type ContributionGraph = {
    /** Total contributions shown by GitHub for the last year. */
    total: number;
    /** weeks[week][day] -> contribution level 0–4, Sunday first. */
    weeks: number[][];
};

const CONTRIBUTIONS_URL = (username: string) =>
    `https://github.com/users/${encodeURIComponent(username)}/contributions`;

/**
 * GitHub does not expose the contribution calendar through its REST API,
 * so the public profile HTML is parsed instead. The result is cached for a
 * day and refreshed by the next request after it expires.
 */
export async function getContributions(
    username: string,
): Promise<ContributionGraph | null> {
    "use cache";
    cacheLife("days");

    try {
        const response = await fetch(CONTRIBUTIONS_URL(username), {
            headers: {
                Accept: "text/html",
                "User-Agent": "Mozilla/5.0 (compatible; portfolio)",
            },
        });

        if (!response.ok) return null;
        return parseContributions(await response.text());
    } catch {
        // The section falls back to a plain profile link when GitHub is
        // unreachable, so a failed request never breaks the page.
        return null;
    }
}

export function parseContributions(html: string): ContributionGraph | null {
    const totalMatch = html.match(/([\d,]+)\s*contributions/);
    if (!totalMatch) return null;

    const total = Number(totalMatch[1].replace(/,/g, ""));
    if (!Number.isFinite(total)) return null;

    const weeks: number[][] = [];

    for (const tag of html.match(/<td\b[^>]*>/g) ?? []) {
        const id = tag.match(
            /id="contribution-day-component-(\d+)-(\d+)"/,
        );
        const level = tag.match(/data-level="(\d)"/);
        if (!id || !level) continue;

        const day = Number(id[1]);
        const week = Number(id[2]);
        if (!weeks[week]) weeks[week] = Array(7).fill(0);
        weeks[week][day] = Number(level[1]);
    }

    if (weeks.length === 0) return null;

    return {
        total,
        weeks: Array.from({ length: weeks.length }, (_, week) =>
            Array.from({ length: 7 }, (_, day) => weeks[week]?.[day] ?? 0),
        ),
    };
}
