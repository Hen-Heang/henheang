import type { Metadata } from "next"
import { ResumePage } from "@/src/components/resume/ResumePage"
import { getSiteContent } from "@/src/lib/db/portfolio"
import { profileData } from "@/data/profile"
import { positioning } from "@/src/lib/content/positioning"
import { pageMetadata } from "@/src/lib/content/page-metadata"

// Re-render at most once a minute so admin edits show up without a redeploy
export const revalidate = 60

const resumeTitle = `Resume — ${profileData.fullName} | ${positioning.headline}`

export const metadata: Metadata = {
    ...pageMetadata({
        title: resumeTitle,
        socialTitle: resumeTitle,
        description: `ATS-friendly resume of ${profileData.fullName}, a software engineer in Seoul: enterprise financial and digital payment systems with Java, Spring Boot, MyBatis, SQL, and Oracle, plus AI-assisted development.`,
        path: "/resume",
        type: "profile",
    }),
    // Absolute: the root "%s | Hen Heang" template would repeat the name.
    title: { absolute: resumeTitle },
}

export default async function ResumeRoute() {
    const cv = await getSiteContent("cv")
    return <ResumePage cv={cv} />
}
