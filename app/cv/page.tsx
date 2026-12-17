import type { Metadata } from "next"
import { CVPage } from "@/src/components/cv/CVPage"
import { getSiteContent } from "@/src/lib/db/portfolio"
import { profileData } from "@/data/profile"
import { positioning } from "@/src/lib/content/positioning"
import { pageMetadata } from "@/src/lib/content/page-metadata"

// Re-render at most once a minute so admin edits show up without a redeploy
export const revalidate = 60

const cvTitle = `CV — ${profileData.fullName} | ${positioning.headline}`

export const metadata: Metadata = {
    ...pageMetadata({
        title: cvTitle,
        socialTitle: cvTitle,
        description: `Visual CV of ${profileData.fullName} — experience at Bizplay and KOSIGN, selected projects, skills, certifications, and languages.`,
        path: "/cv",
        type: "profile",
    }),
    // Absolute: the root "%s | Hen Heang" template would repeat the name.
    title: { absolute: cvTitle },
}

export default async function CVRoute() {
    const cv = await getSiteContent("cv")
    return <CVPage cv={cv} />
}
