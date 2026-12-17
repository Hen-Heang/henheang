import type { Project } from "@/src/lib/types"

export type ProjectAvailabilityTone = "live" | "wip" | "archived"

/** Dot colour classes for each tone — shared by cards, feature panels, and StatusBadge. */
export const availabilityDot: Record<ProjectAvailabilityTone, string> = {
    live: "bg-success",
    wip: "bg-warning",
    archived: "bg-fg-muted",
}

export function hasLiveLink(project: Project): boolean {
    return Boolean(project.demo && project.demo !== "#")
}

/**
 * One label for a project's current state, used everywhere a project is
 * shown. A verified `status` wins; otherwise fall back to what can be
 * observed from the links (live site, public source, or case study only).
 */
export function getProjectAvailability(project: Project): {
    label: string
    tone: ProjectAvailabilityTone
} {
    if (project.confidential) return { label: "Private", tone: "wip" }
    switch (project.status) {
        case "Live":
            return { label: "Live", tone: "live" }
        case "In development":
        case "Experimental":
        case "In transition":
            return { label: project.status, tone: "wip" }
    }
    if (hasLiveLink(project)) return { label: "Live", tone: "live" }
    if (project.github) return { label: "Source available", tone: "archived" }
    return { label: "Case study", tone: "archived" }
}

/** Text for the `demo` link: "Live demo" unless the project names something more accurate. */
export function getLiveLinkLabel(project: Project): string {
    return project.liveLabel ?? "Live demo"
}
