import type { Metadata } from "next"
import { ContactPageClient } from "./ContactPageClient"
import { pageMetadata } from "@/src/lib/content/page-metadata"

const title = "Contact"
const description = "Get in touch — email, LinkedIn, Telegram, or GitHub. Currently based in Seoul, South Korea and open to new opportunities."

export const metadata: Metadata = pageMetadata({ title, description, path: "/contact" })

export default function ContactPage() {
    return <ContactPageClient />
}
