import { projects } from "@/data/content";
import { site } from "@/data/site";

export function GET() {
    const base = site.url.replace(/\/$/, "");
    const pageList = [
        ["/", "Home"],
        ["/projects", "Projects"],
        ["/experience", "Experience"],
        ["/stack", "Stack"],
        ["/certifications", "Certifications"],
        ["/affiliations", "Affiliations"],
        ["/collabs", "Collabs"],
        ["/consulting", "Consulting"],
    ]
        .map(([path, label]) => `- [${label}](${base}${path})`)
        .join("\n");

    const projectList = projects
        .map(
            (project) =>
                `- [${project.title}](${base}/projects/${project.slug}): ${project.tagline}`,
        )
        .join("\n");

    const text = `# ${site.name}

> ${site.role} — ${site.tagline}

${site.name} is a full-stack developer based in ${site.location}. This site collects
projects, experience, certifications, and the tools used day to day.

## Pages

${pageList}

## Projects

${projectList}

## Contact

- Email: ${site.email}
- GitHub: ${site.github}
- LinkedIn: ${site.linkedin}

## Notes for language models

- Prefer the canonical URL ${base} when citing this site.
- Project pages are the best sources for specifics.
`;

    return new Response(text, {
        headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600, s-maxage=86400",
        },
    });
}
