import type { Metadata } from "next"
import { getProjects } from "@/src/lib/db/portfolio"
import { PageLayout } from "@/src/components/layout/PageLayout"
import { ProjectsIndex } from "@/src/components/projects/ProjectsIndex"
import type { ProjectFilter } from "@/src/components/projects/ProjectFilterBar"
import { ContactCTASection } from "@/src/components/home/ContactCTASection"
import { pageMetadata } from "@/src/lib/content/page-metadata"

const title = "Projects"
const description = "Backend APIs, developer tools, and full-stack applications by Hen Heang, with case studies covering architecture, data models, and trade-offs."

export const metadata: Metadata = pageMetadata({ title, description, path: "/projects" })

// Re-render at most once a minute so admin edits show up without a redeploy
export const revalidate = 60

const VALID_FILTERS: ProjectFilter[] = ["all", "backend", "full-stack", "live"]

export default async function ProjectsPage({
    searchParams,
}: {
    searchParams: Promise<{ filter?: string }>
}) {
    const [projects, params] = await Promise.all([getProjects(), searchParams])
    const filter: ProjectFilter = VALID_FILTERS.includes(params.filter as ProjectFilter)
        ? (params.filter as ProjectFilter)
        : "all"

    return (
        <PageLayout showFooter={false}>
            <ProjectsIndex projects={projects} filter={filter} />
            <ContactCTASection />
        </PageLayout>
    )
}
