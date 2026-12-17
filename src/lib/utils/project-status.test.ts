import { describe, expect, it } from "vitest"
import { projects } from "@/data/projects"
import { getLiveLinkLabel, getProjectAvailability } from "./project-status"
import type { Project } from "@/src/lib/types"

const base: Project = {
    slug: "x",
    title: "X",
    description: "",
    technologies: [],
    image: "/x.png",
}

describe("project availability", () => {
    it("prefers a verified status over link-based inference", () => {
        expect(
            getProjectAvailability({
                ...base,
                status: "Experimental",
                github: "https://github.com/a/b",
            }),
        ).toEqual({ label: "Experimental", tone: "wip" })
        expect(
            getProjectAvailability({
                ...base,
                status: "In transition",
                demo: "https://a.b",
            }).label,
        ).toBe("In transition")
    })

    it("falls back to live, source, then case study", () => {
        expect(
            getProjectAvailability({ ...base, demo: "https://a.b" }).label,
        ).toBe("Live")
        expect(
            getProjectAvailability({
                ...base,
                demo: "#",
                github: "https://github.com/a/b",
            }).label,
        ).toBe("Source available")
        expect(getProjectAvailability(base).label).toBe("Case study")
    })

    it("marks confidential work as private regardless of status", () => {
        expect(
            getProjectAvailability({
                ...base,
                confidential: true,
                status: "Live",
            }).label,
        ).toBe("Private")
    })

    it("uses the project's own label for the live link", () => {
        expect(getLiveLinkLabel(base)).toBe("Live demo")
        expect(getLiveLinkLabel({ ...base, liveLabel: "Open app" })).toBe(
            "Open app",
        )
    })

    it("only marks a project Live when it has a reachable link", () => {
        for (const project of projects.filter((p) => p.status === "Live")) {
            expect(project.demo, project.slug).toMatch(/^https:\/\//)
        }
    })
})
