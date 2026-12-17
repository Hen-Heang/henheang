import { profileData } from "@/data/profile"
import labDocs from "@/data/lab-docs.json"
import { positioning } from "@/src/lib/content/positioning"

/**
 * schema.org JSON-LD for the portfolio. One Person node with a stable @id is
 * the author identity everything else points at — this site, the About
 * ProfilePage, and the Engineering Lab at lab.henheang.site — so search
 * engines can connect the portfolio and the Lab to the same person.
 *
 * Every value comes from data already shown on the site; nothing here may add
 * a fact (employer, school, profile link) that the pages don't show.
 */

const SITE = profileData.portfolioUrl
export const PERSON_ID = `${SITE}/#person`
export const WEBSITE_ID = `${SITE}/#website`
export const LAB_ID = `${labDocs.url}/#website`

const personRef = { "@id": PERSON_ID }

export const personJsonLd = {
    "@type": "Person",
    "@id": PERSON_ID,
    name: profileData.fullName,
    alternateName: profileData.koreanName,
    url: SITE,
    image: `${SITE}${profileData.profileImage}`,
    jobTitle: positioning.title,
    description: positioning.metaDescription,
    nationality: { "@type": "Country", name: "Cambodia" },
    homeLocation: {
        "@type": "Place",
        address: {
            "@type": "PostalAddress",
            addressLocality: "Seoul",
            addressCountry: "KR",
        },
    },
    worksFor: {
        "@type": "Organization",
        name: profileData.company,
        parentOrganization: { "@type": "Organization", name: "Webcash Group" },
    },
    alumniOf: [
        {
            "@type": "CollegeOrUniversity",
            name: "Royal University of Phnom Penh",
        },
        {
            "@type": "EducationalOrganization",
            name: "Korea Software HRD Center",
        },
    ],
    knowsAbout: profileData.knowsAbout,
    knowsLanguage: profileData.languages.map((language) => language.name),
    // Verified identity profiles only. The Engineering Lab is linked as a
    // site this person authored (see labWebsiteJsonLd), not as a profile.
    sameAs: [profileData.socialLinks.github, profileData.socialLinks.linkedin],
    subjectOf: { "@type": "WebPage", name: "Resume", url: profileData.cvUrl },
}

export const websiteJsonLd = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE,
    name: profileData.fullName,
    alternateName: `${profileData.fullName} — Portfolio`,
    description: positioning.metaDescription,
    inLanguage: "en",
    author: personRef,
    publisher: personRef,
}

export const labWebsiteJsonLd = {
    "@type": "WebSite",
    "@id": LAB_ID,
    url: labDocs.url,
    name: "Engineering Lab",
    description:
        "Software engineering from fundamentals to production — Java, Spring Boot, databases, payment systems, DevOps, and AI engineering — in English and Khmer.",
    inLanguage: ["en", "km"],
    author: personRef,
    publisher: personRef,
}

/** Site-wide graph, rendered once in the root layout. */
export const siteGraphJsonLd = {
    "@context": "https://schema.org",
    "@graph": [personJsonLd, websiteJsonLd, labWebsiteJsonLd],
}

/** ProfilePage for /about — the page whose main subject is the person. */
export function profilePageJsonLd(url: string) {
    return {
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        url,
        name: `About ${profileData.fullName}`,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: personRef,
    }
}

/** Serialize for a <script type="application/ld+json">, escaping "<" so content can't close the tag. */
export function toJsonLdScript(data: unknown): string {
    return JSON.stringify(data).replace(/</g, "\\u003c")
}
