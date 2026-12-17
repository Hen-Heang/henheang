import type { Metadata } from "next"
import { profileData } from "@/data/profile"
import { positioning } from "@/src/lib/content/positioning"

/**
 * The site-wide social card (app/opengraph-image.tsx). Next only attaches the
 * file-based image to pages that don't define their own `openGraph`, so pages
 * that do must pass it explicitly or their shares go out without a picture.
 */
export const DEFAULT_SOCIAL_IMAGE = {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: `${profileData.fullName} — ${positioning.headline}`,
}

type PageMetadataInput = {
    /** Short page title; the root template appends " | Hen Heang". */
    title: string
    description: string
    /** Path from the site root, e.g. "/about". */
    path: string
    /** Title for social cards, where no template is applied. Defaults to "<title> | Hen Heang". */
    socialTitle?: string
    type?: "website" | "profile" | "article"
    /** Page-specific preview image; defaults to the site-wide card. */
    image?: { url: string; alt: string }
}

/**
 * Consistent per-page metadata: canonical URL, Open Graph, and a Twitter card
 * that carries this page's own title and description. Without an explicit
 * `twitter` block, Next inherits the root layout's, so every subpage was
 * sharing the homepage's title and description.
 */
export function pageMetadata({
    title,
    description,
    path,
    socialTitle = `${title} | ${profileData.fullName}`,
    type = "website",
    image,
}: PageMetadataInput): Metadata {
    const url = `${profileData.portfolioUrl}${path}`
    const images = [image ?? DEFAULT_SOCIAL_IMAGE]
    return {
        title,
        description,
        alternates: { canonical: url },
        openGraph: {
            type,
            url,
            siteName: profileData.fullName,
            locale: "en_US",
            title: socialTitle,
            description,
            images,
        },
        twitter: {
            card: "summary_large_image",
            title: socialTitle,
            description,
            images,
        },
    }
}
