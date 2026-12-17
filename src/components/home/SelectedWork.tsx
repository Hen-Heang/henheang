import React from "react"
import { Section } from "@/src/components/system/Section"
import { ProjectFeature } from "@/src/components/system/ProjectFeature"
import { ProjectCard } from "@/src/components/projects/ProjectCard"
import { Reveal } from "@/src/components/system/Reveal"
import { TextLink } from "@/src/components/system/TextLink"
import type { Project } from "@/src/lib/types"

/** Flagship panel plus up to three cards. */
export const MAX_HOME_PROJECTS = 4

/**
 * The curated `featured` projects, in data order: the first is shown as a
 * full flagship panel (the strongest backend case study), the rest as cards.
 * If fewer than four are featured, the remaining slots fill from the
 * catalog order. The full catalog lives on /projects.
 */
export function SelectedWork({ projects }: { projects: Project[] }) {
    const ordered = [...projects.filter((p) => p.featured), ...projects]
    const selected = ordered
        .filter(
            (project, index) =>
                ordered.findIndex(
                    (candidate) => candidate.slug === project.slug,
                ) === index,
        )
        .slice(0, MAX_HOME_PROJECTS)

    if (selected.length === 0) return null

    const [flagship, ...supporting] = selected

    return (
        <Section
            id="work"
            eyebrow="Selected Work"
            title="Backend systems and engineering tools"
            description="A backend case study first, then the developer tools and learning platform I'm building. Full architecture and trade-offs are in each case study."
            className="border-t border-border"
            revealHeader
        >
            <Reveal delay={0.05}>
                <ProjectFeature project={flagship} homepage />
            </Reveal>

            {supporting.length > 0 && (
                <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {supporting.map((project, index) => (
                        <Reveal
                            key={project.slug}
                            delay={index * 0.06}
                            className="h-full"
                        >
                            <ProjectCard project={project} />
                        </Reveal>
                    ))}
                </div>
            )}

            <div className="mt-16">
                <TextLink href="/projects">Browse all projects</TextLink>
            </div>
        </Section>
    )
}
