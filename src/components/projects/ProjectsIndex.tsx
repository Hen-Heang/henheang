"use client"

import React from "react"
import Link from "next/link"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { Container } from "@/src/components/system/Container"
import { Eyebrow } from "@/src/components/system/Eyebrow"
import { SectionHeading } from "@/src/components/system/SectionHeading"
import { ProjectFilterBar, type ProjectFilter } from "@/src/components/projects/ProjectFilterBar"
import { ProjectCard } from "@/src/components/projects/ProjectCard"
import { ProjectFeature } from "@/src/components/system/ProjectFeature"
import type { Project } from "@/src/lib/types"

// The first featured project gets the large editorial panel; other featured
// projects follow as a "Featured projects" grid, then everything else.
const MAX_FLAGSHIP = 1

// Prefer curated categories; use technology inference only for older rows
// that do not have a project category.
function hasBackendStack(project: Project): boolean {
    return project.technologies.some((t) => /spring|java|mybatis/i.test(t))
}

function isBackend(project: Project): boolean {
    return project.category === "Backend API" ||
        ((project.category === "Enterprise System" || !project.category) && hasBackendStack(project))
}

function isFullStack(project: Project): boolean {
    return project.category === "Full-Stack Application" ||
        (!project.category && hasBackendStack(project) &&
            project.technologies.some((t) => /next|react/i.test(t)))
}

function isLive(project: Project): boolean {
    return Boolean(project.demo && project.demo !== "#")
}

function matchesFilter(project: Project, filter: ProjectFilter): boolean {
    switch (filter) {
        case "backend":
            return isBackend(project)
        case "full-stack":
            return isFullStack(project)
        case "live":
            return isLive(project)
        default:
            return true
    }
}

export function ProjectsIndex({ projects, filter }: { projects: Project[]; filter: ProjectFilter }) {
    const reduceMotion = useReducedMotion()
    const counts: Record<ProjectFilter, number> = {
        all: projects.length,
        backend: projects.filter(isBackend).length,
        "full-stack": projects.filter(isFullStack).length,
        live: projects.filter(isLive).length,
    }

    const filtered = projects.filter((p) => matchesFilter(p, filter))
    // Featured projects (real `featured` flag, in curated data order) come
    // first: one large editorial panel, then the rest of the featured set as
    // cards. Unfeatured projects follow under their own heading. A project
    // appears once, and every group respects the active filter.
    const featuredAll = filtered.filter((p) => p.featured)
    const flagship = featuredAll.slice(0, MAX_FLAGSHIP)
    const featuredRest = featuredAll.slice(MAX_FLAGSHIP)
    const others = filtered.filter((p) => !p.featured)
    const groups = [
        { id: "featured", title: "Featured projects", items: featuredRest },
        { id: "other", title: "Other projects", items: others },
    ].filter((group) => group.items.length > 0)

    return (
        <div className="py-section pt-8 sm:pt-16 md:pt-20">
            <Container>
                <Eyebrow className="mb-4">Projects</Eyebrow>
                <SectionHeading
                    as="h1"
                    size="lg"
                    className="max-w-3xl text-3xl font-semibold leading-[1.08] tracking-[-0.035em] sm:text-4xl lg:text-5xl"
                >
                    Selected engineering work
                </SectionHeading>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-fg-secondary">
                    Start with the strongest backend case study, then the featured developer tools and learning platform, then everything else by stack, role, and engineering focus.
                </p>

                <div className="mt-10">
                    <ProjectFilterBar active={filter} counts={counts} />
                </div>

                {/* Visually hidden: the active filter pill already shows the count. Kept as a live status so screen readers hear the result of a filter change. */}
                <p className="sr-only" role="status">
                    {filtered.length} {filtered.length === 1 ? "project" : "projects"}
                </p>

                {filtered.length === 0 ? (
                    <div className="mt-16 flex flex-col items-center gap-4 text-center" role="status">
                        <p className="text-fg-muted">No projects in this category yet.</p>
                        <Link href="/projects" className="text-sm font-medium text-brand hover:text-brand-hover">
                            View all projects
                        </Link>
                    </div>
                ) : (
                    <>
                        {flagship.length > 0 && (
                            <section className="mt-10" aria-label="Flagship project">
                                {flagship.map((project, i) => (
                                    <ProjectFeature key={project.slug} project={project} reverse={i % 2 === 1} />
                                ))}
                            </section>
                        )}

                        {groups.map((group, groupIndex) => (
                            <section
                                key={group.id}
                                aria-labelledby={`projects-${group.id}`}
                                className={flagship.length > 0 || groupIndex > 0 ? "mt-14 sm:mt-16" : "mt-10"}
                            >
                                <h2 id={`projects-${group.id}`} className="mb-6 text-lg font-semibold tracking-tight text-fg">
                                    {group.title}
                                </h2>
                                <motion.div layout className="grid gap-6 sm:grid-cols-1 lg:grid-cols-2">
                                    <AnimatePresence initial={false} mode="popLayout">
                                        {group.items.map((project) => (
                                            <motion.div
                                                layout
                                                key={project.slug}
                                                className="h-full"
                                                initial={reduceMotion ? false : { y: 8 }}
                                                animate={{ y: 0 }}
                                                exit={reduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
                                                transition={{ duration: 0.2 }}
                                            >
                                                <ProjectCard project={project} />
                                            </motion.div>
                                        ))}
                                    </AnimatePresence>
                                </motion.div>
                            </section>
                        ))}
                    </>
                )}
            </Container>
        </div>
    )
}
