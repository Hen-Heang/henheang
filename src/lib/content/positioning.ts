/**
 * Canonical positioning copy — the single source of truth for how the
 * portfolio describes Heang.
 *
 * These strings are code-owned on purpose. They are editorial positioning
 * (not structured records), they must stay identical across the homepage,
 * About page, CV, page metadata, and the AI assistant, and they are reviewed
 * in pull requests like any other copy. Structured content — projects,
 * experience, education, skills, CV sections — stays Supabase-first with the
 * `data/*.ts` files as its typed fallback (see src/lib/db/portfolio.ts).
 *
 * Nothing here may claim experience, metrics, or technologies that aren't
 * evidenced elsewhere in the portfolio data. AI wording describes AI-assisted
 * software development and the developer tools built for it — not ML
 * engineering, model training, or production agent platforms.
 */

export const positioning = {
    /** The role, on its own — hero line, About H1, JSON-LD jobTitle, and the current job title. */
    title: "Software Engineer",

    /** What the engineering work centers on, shown beside the title. */
    specialization: "Backend Systems · Digital Payments · AI Engineering",

    /**
     * Professional headline for page titles, the CV header, and Open Graph.
     * A personal-brand line, not an employment title — the job titles in
     * data/experience.ts stay exactly as employed.
     */
    headline: "Software Engineer – Backend, Payments & AI",

    /** Core backend technologies shown on the first screen. */
    coreStack: ["Java", "Spring Boot", "MyBatis", "SQL", "PostgreSQL", "Oracle", "REST APIs"],

    /** Hero lead — who and what, in one sentence. */
    description:
        "I'm a Cambodian software engineer in Seoul, South Korea, building and maintaining enterprise financial and digital payment systems.",

    /** Hero supporting paragraph — the stack and the current exploration. */
    supporting:
        "I work mainly with Java, Spring Boot, MyBatis and SQL. Alongside that work, I explore AI-assisted engineering and build developer tools for AI workflows that stay reliable because every result is checked.",

    /** Search and social description, written in the third person. */
    metaDescription:
        "Hen Heang is a Cambodian software engineer based in Seoul, specializing in Java, Spring Boot, digital payments and AI-assisted development.",

    /**
     * About narrative, as three paragraphs. Rendered on /about and reused as
     * the homepage About summary and in the assistant's knowledge base, so
     * the same story is told everywhere.
     */
    about: [
        "I'm Hen Heang, a Cambodian software engineer working in Seoul, South Korea. My foundation is backend engineering with Java, Spring Boot, Spring MVC, MyBatis, SQL, PostgreSQL, and Oracle. When a product needs a web interface, I also work with JSP, JSTL, jQuery, TypeScript, and Next.js.",
        "At Bizplay (Webcash Group) I build and maintain enterprise financial applications, including digital payment and voucher systems. Much of that work is careful change to established enterprise code: analyzing requirements, writing MyBatis and Oracle SQL, debugging, testing, and preparing changes for review. I use AI coding assistants such as Claude Code and Codex to explore code, investigate bugs, and check SQL. The AI speeds up the investigation; the verification and the decision stay with me.",
        "Outside work I build developer tools and learning resources. Axio is my local workspace for AI-assisted development, and the Engineering Lab is a public guide to software engineering in English and Khmer, from fundamentals to production. Through them I am learning agent workflows, MCP, evaluations, and DevOps. I care about maintainable systems, explicit decisions, and software that solves real problems.",
    ],
} as const

/** Single-paragraph form of the About narrative, for metadata and the CV summary. */
export const aboutSummary = positioning.about.join(" ")

/** "Software Engineer · Backend Systems · Digital Payments · AI Engineering" — compact one-line form. */
export const positioningLine = `${positioning.title} · ${positioning.specialization}`
