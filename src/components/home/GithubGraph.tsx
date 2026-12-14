const CELL = 13;
const OFFSET = 6.5;

const RADIUS = [1.1, 2.1, 3.1, 4.2, 5.2];
const OPACITY = [0.12, 0.55, 0.75, 0.9, 1];

type GithubGraphProps = {
    /** weeks[week][day] -> contribution level 0–4, Sunday first. */
    weeks: number[][];
};

export default function GithubGraph({ weeks }: GithubGraphProps) {
    const circles: React.ReactNode[] = [];

    weeks.forEach((days, week) => {
        days.forEach((level, day) => {
            circles.push(
                <circle
                    key={`${week}-${day}`}
                    cx={OFFSET + week * CELL}
                    cy={OFFSET + day * CELL}
                    r={RADIUS[level] ?? RADIUS[0]}
                    fill="currentColor"
                    opacity={OPACITY[level] ?? OPACITY[0]}
                />,
            );
        });
    });

    return (
        <svg
            viewBox={`0 0 ${weeks.length * CELL} 91`}
            className="h-auto w-full text-ink"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="GitHub contribution graph for the last year">
            {circles}
        </svg>
    );
}
