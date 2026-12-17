import type { ExperienceItem } from "@/src/lib/types"

/**
 * Work history — the single source for the About timeline, the homepage
 * experience section, the AI assistant, and the CV/resume (data/cv-data.ts
 * derives its experience list from this array).
 *
 * `role` is the employment title exactly as held. Keep company details
 * generic: no internal project names, URLs, client names, or identifiers.
 */
export const experiences: ExperienceItem[] = [
    {
        role: "Software Engineer",
        company: "Bizplay",
        period: "October 2025 — Present",
        location: "Seoul, South Korea",
        summary: "Building and maintaining enterprise financial applications, including digital payment and voucher systems, at Bizplay (Webcash Group) for government agencies and corporate clients.",
        highlights: [
            "Develop and maintain enterprise financial applications, including digital payment and voucher systems and their administration screens",
            "Implement backend business logic with Java, Spring, and MyBatis",
            "Write, analyze, and debug SQL against Oracle databases",
            "Maintain established enterprise web applications built with JSP, JSTL, and jQuery",
            "Analyze requirements and investigate defects before changing code",
            "Test changes and prepare them for code review",
            "Use AI-assisted workflows with Claude Code and Codex for code analysis, debugging, SQL checks, and review preparation to work more productively, while owning the correctness of each change",
            "Collaborate with development teams and follow established coding standards in a Korean enterprise environment",
        ],
        stack: ["Java", "Spring", "MyBatis", "Oracle", "SQL", "JSP", "JSTL", "jQuery", "JavaScript", "HTML/CSS"],
    },
    {
        role: "Software Engineer",
        company: "KOSIGN (Korea Software Innovation Global Network)",
        period: "January 2024 — October 2025",
        location: "Phnom Penh, Cambodia",
        summary: "Developed B2B financial platforms including billing systems and e-commerce solutions. Built end-to-end features from database design to API implementation.",
        highlights: [
            "Developed Spring Boot and MyBatis REST APIs for WeBill365, a B2B billing product with Vietnamese banking integrations",
            "Designed PostgreSQL database schemas and optimized query performance",
            "Implemented Spring Security with JWT authentication",
            "Integrated Zalo, SMS, and Telegram delivery channels for transactional notifications",
            "Collaborated with Korean development teams on architecture design and code reviews",
        ],
        stack: ["Java 8+", "Spring Boot", "MyBatis", "PostgreSQL", "Spring Security", "Next.js", "TypeScript"],
    },
]
