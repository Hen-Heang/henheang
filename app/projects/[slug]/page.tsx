import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { getProjectBySlug, getProjectSlugs, getAdjacentProjects } from "@/src/lib/db/portfolio"
import { PageLayout } from "@/src/components/layout/PageLayout"
import { CaseStudy } from "@/src/components/projects/CaseStudy"
import { pageMetadata } from "@/src/lib/content/page-metadata"

// Re-render at most once a minute so admin edits show up without a redeploy
export const revalidate = 60

export async function generateStaticParams() {
    const slugs = await getProjectSlugs()
    return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>
}): Promise<Metadata> {
    const { slug } = await params
    const project = await getProjectBySlug(slug)
    if (!project) return {}
    return pageMetadata({
        title: project.title,
        description: project.description,
        path: `/projects/${project.slug}`,
        type: "article",
        // Social networks don't render SVG previews; those fall back to the site card.
        image: project.image && !/\.svg$/i.test(project.image)
            ? { url: project.image, alt: `${project.title.split(" — ")[0]} — project preview` }
            : undefined,
    })
}

export default async function ProjectPage({
    params,
}: {
    params: Promise<{ slug: string }>
}) {
    const { slug } = await params
    const project = await getProjectBySlug(slug)
    if (!project) notFound()

    const { next } = await getAdjacentProjects(slug)

    return (
        <PageLayout>
            <CaseStudy project={project} nextProject={next} />
        </PageLayout>
    )
}
