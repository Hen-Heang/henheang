/**
 * CV Data - Single Source of Truth
 * ================================
 * Edit this file (plus data/experience.ts for work history) to update your CV. Both /cv (portfolio-style) and
 * /resume (ATS-friendly) render from this same data through `getSiteContent("cv")`.
 *
 * Sections you can update:
 *  - personal    → name, title, contact info, links
 *  - summary     → professional summary paragraph
 *  - experience  → derived from data/experience.ts — edit work history there
 *  - education   → degrees, certifications, training
 *  - skills      → skill categories (text lists, no proficiency bars)
 *  - projects    → featured projects (`featured: true` shows on /resume too)
 *  - certifications → picked from data/achievements.ts by id
 *  - volunteering → completed entries from data/community.ts
 *  - languages   → spoken languages (text level, no percentages)
 */

import { profileData } from "./profile"
import { experiences } from "./experience"
import { rawAchievements } from "./achievements"
import { communityActivities } from "./community"
import { positioning } from "@/src/lib/content/positioning"
import type { ExperienceItem as TimelineExperience } from "@/src/lib/types"

export type PersonalInfo = {
  name: string
  title: string
  subtitle?: string
  photo?: string
  location: string
  phone?: string
  email: string
  linkedin?: string
  github?: string
  portfolio?: string
}

export type ExperienceItem = {
  company: string
  title: string
  location: string
  startDate: string
  endDate: string
  current?: boolean
  bullets: string[]
  stack?: string[]
}

export type EducationItem = {
  school: string
  degree: string
  startDate: string
  endDate: string
  description?: string
}

export type ProjectItem = {
  name: string
  /** Short label, e.g. "Backend API" — shown as a category tag. */
  category?: string
  description: string
  /** 1-2 technical achievement bullets. */
  bullets?: string[]
  technologies: string[]
  github?: string | null
  live?: string | null
  /** Internal case-study route, e.g. "/projects/h-phsar". Omit if none is publicly viewable. */
  caseStudy?: string | null
  /** Shown on /resume (top 3); all featured + non-featured projects may show on /cv. */
  featured?: boolean
}

export type LanguageItem = {
  name: string
  level: string
}

export type SkillGroup = {
  category: string
  items: string[]
}

export type CertificationItem = {
  name: string
  issuer: string
  year: string
}

export type VolunteeringItem = {
  role: string
  title: string
  audience: string
  location: string
}

/**
 * Work history comes from data/experience.ts (the same array the About
 * timeline and homepage render), so the CV can't drift from the portfolio.
 * "October 2025 — Present" → startDate "October 2025", endDate "Present".
 */
function toCvExperience(job: TimelineExperience): ExperienceItem {
  const [startDate, endDate = ""] = job.period.split(/\s+[—–-]\s+/)
  return {
    company: job.company,
    title: job.role,
    location: job.location ?? "",
    startDate: startDate.trim(),
    endDate: endDate.trim(),
    current: /present/i.test(endDate),
    bullets: job.highlights ?? [],
    stack: job.stack,
  }
}

/**
 * Certificates shown on the resume and CV, picked by id from
 * data/achievements.ts (the verified list rendered on /about). Office-skills
 * and wellbeing certificates stay on /about only.
 */
const CV_CERTIFICATE_IDS = ["15", "13", "12", "18", "19", "14", "11"]

export const cvData: CVData = {
  personal: {
    name: profileData.fullName,
    title: positioning.headline,
    subtitle: "Java · Spring Boot · MyBatis · SQL · Oracle · PostgreSQL · Digital Payments · AI-Assisted Development",
    photo: profileData.myImage,
    location: profileData.location,
    email: profileData.email,
    linkedin: profileData.socialLinks.linkedin,
    github: profileData.socialLinks.github,
    portfolio: profileData.portfolioUrl,
  } satisfies PersonalInfo,

  summary:
    "Cambodian software engineer based in Seoul with 2+ years of experience building Java and Spring applications in Cambodian and Korean enterprise environments. At Bizplay (Webcash Group) I build and maintain enterprise financial applications, including digital payment and voucher systems, with Java, Spring, MyBatis, Oracle SQL, and JSP/jQuery screens. At KOSIGN I built Spring Boot and MyBatis REST APIs, PostgreSQL schemas, and JWT security for a B2B billing platform. I use Claude Code and Codex for requirement analysis, code exploration, debugging, SQL analysis, and review preparation, and I verify every change. Outside work I build Axio, an experimental AI-assisted development workspace, and the Engineering Lab, a software engineering guide in English and Khmer. Agent workflows, MCP, and evaluations are current learning areas, not production experience.",

  experience: experiences.map(toCvExperience),

  education: [
    {
      school: "Royal University of Phnom Penh",
      degree: "Bachelor of Computer Science",
      startDate: "March 2020",
      endDate: "May 2024",
      description: "Focused on software development, algorithms, and web technologies.",
    },
    {
      school: "Korea Software HRD Center",
      degree: "Full-Stack & Mobile Development Training",
      startDate: "July 2023",
      endDate: "April 2024",
      description: "Intensive training in full-stack development and Android application development using Java and Kotlin.",
    },
    {
      school: "ANT Technology Training Center",
      degree: "Basic C++ Programming Certificate",
      startDate: "March 2021",
      endDate: "July 2021",
      description: "Introduction to programming concepts and problem solving with C++.",
    },
  ] satisfies EducationItem[],

  /**
   * Categorised skill lists. Order reflects priority for backend roles.
   * Everything above "Currently Learning" is demonstrated in professional
   * work or public projects; "Currently Learning" is labeled as such on every
   * view. IDE names (IntelliJ IDEA, WebStorm) are filtered out of the ATS
   * resume view in ResumeSkills — they stay here for the portfolio CV only.
   */
  skills: [
    {
      category: "Backend",
      items: ["Java", "Spring Boot", "Spring MVC", "MyBatis", "Spring Security", "REST APIs", "Maven"],
    },
    {
      category: "Database",
      items: ["SQL", "Oracle", "PostgreSQL", "MySQL", "Schema Design", "Query Optimization"],
    },
    {
      category: "Web",
      items: ["JSP", "JSTL", "jQuery", "JavaScript", "TypeScript", "Next.js", "React", "Tailwind CSS"],
    },
    {
      // Verified: Claude Code and Codex in daily work; OpenAI API in this site's
      // assistant (app/api/chat/route.ts) and H-Space; Anthropic API in Luyra's
      // former Money Coach (public Hen-Heang/luyra-web history).
      category: "AI-Assisted Development",
      items: ["Claude Code", "Codex", "AI-Assisted Code Review", "Prompt Design", "OpenAI API", "Anthropic API"],
    },
    {
      category: "Tools & Delivery",
      items: ["Git", "GitHub", "GitHub Actions (CI)", "Postman", "Swagger", "IntelliJ IDEA", "WebStorm", "Vercel"],
    },
    {
      category: "Currently Learning",
      items: ["MCP", "Agent workflows", "AI evaluations", "Docker", "CI/CD pipelines", "Nginx"],
    },
  ] satisfies SkillGroup[],

  /**
   * Projects. `featured: true` = shown on /resume; /cv shows all of them.
   * Names and GitHub links must match data/projects.ts (positioning.test.ts).
   * Omit github when the repository is private, and set live/caseStudy to
   * null when a link isn't publicly reachable — never leave a broken or
   * misleading link. We Commerce stays omitted (hidden everywhere).
   */
  projects: [
    {
      name: "H-Phsar",
      category: "Backend API",
      description:
        "Backend API for a B2B marketplace connecting distributors and retailers, built on Spring Boot 3 and PostgreSQL.",
      bullets: [
        "Designed the data model for stores, product catalogs, and carts, and implemented an order state machine with OTP-based verification.",
        "Delivered real-time order notifications over WebSocket.",
      ],
      technologies: ["Spring Boot 3", "Java 17", "MyBatis", "PostgreSQL", "WebSocket"],
      github: "https://github.com/Hen-Heang/h-phsar-api",
      live: null,
      caseStudy: "/projects/h-phsar",
      featured: true,
    },
    {
      name: "AuthHub",
      category: "Backend API",
      description:
        "Reusable authentication service as a multi-module Spring Boot 3.5 build, with a sample business API that consumes it.",
      bullets: [
        "Implemented JWT issue, refresh, and database-backed revocation, Google ID-token login, TOTP MFA with backup codes, RBAC, audit logging, and rate limiting.",
        "Kept the schema under Flyway with Hibernate validation only, so schema drift fails at startup instead of silently.",
      ],
      technologies: ["Spring Boot 3", "Java 17", "Spring Security", "PostgreSQL", "Flyway"],
      github: "https://github.com/Hen-Heang/authhub",
      live: null,
      caseStudy: "/projects/authhub",
      featured: true,
    },
    {
      name: "Axio",
      category: "Developer Tool · Experimental",
      description:
        "Local-only workspace for AI-assisted development, built on AX Engineering Harness, my schema-checked engineering layer and CLI.",
      bullets: [
        "Built task-centered AI sessions: Claude Code in read-only plan mode, reusable prompt templates, and results recorded as unverified claims until quality gates pass.",
        "Designed versioned JSON Schema contracts and an ax CLI that runs declared quality gates and executes Git, pull request, and deployment plans only after approval.",
      ],
      technologies: ["TypeScript", "Next.js 16", "React 19", "JSON Schema", "Claude Code"],
      github: "https://github.com/Hen-Heang/Axio",
      live: null,
      caseStudy: "/projects/axio",
      featured: true,
    },
    {
      name: "Engineering Lab",
      category: "Learning Platform",
      description:
        "Public software engineering guide in English and Khmer, from computer foundations to production engineering.",
      bullets: [
        "Wrote an eleven-level roadmap with practical backend, payment, and AI engineering lessons and hands-on labs.",
        "Validate content and run the SQL exercises against embedded PostgreSQL on every build before deploying to Vercel.",
      ],
      technologies: ["VitePress", "Markdown", "Java", "SQL", "PostgreSQL"],
      live: "https://lab.henheang.site",
      caseStudy: "/projects/engineering-lab",
      featured: true,
    },
    {
      name: "H-Space",
      category: "Full-Stack App",
      description:
        "Personal productivity and learning hub on Next.js and Supabase, including Hengo Learning for Korean with spaced repetition and AI coaching.",
      bullets: [
        "Kept learning data behind Supabase RLS and routed authenticated AI work through JWT-verified Next.js handlers with per-user limits, using OpenAI and the Vercel AI SDK.",
        "Merged the Luyra finance app in as a staged migration, then froze Finance as read-only when finance moved back to Luyra.",
      ],
      technologies: ["Next.js 16", "React 19", "TypeScript", "Supabase", "Neon Postgres", "Vercel AI SDK", "OpenAI"],
      github: "https://github.com/Hen-Heang/h-space",
      live: "https://hengo.henheang.site/home",
      caseStudy: "/projects/hengo",
      featured: false,
    },
    {
      name: "Luyra",
      category: "Full-Stack App · In transition",
      description:
        "Mobile-first personal finance app for spending, budgets, savings, and monthly reviews, being restarted as a standalone app.",
      bullets: [
        "Scheduled Telegram, email, and web push reports, with ownership checks on every write that stores a category or payment method.",
      ],
      technologies: ["Next.js 16", "TypeScript", "Supabase Auth", "PostgreSQL", "Zod"],
      github: "https://github.com/Hen-Heang/luyra-web",
      live: "https://luyra.henheang.site",
      caseStudy: "/projects/luyra",
      featured: false,
    },
  ] satisfies ProjectItem[],

  certifications: rawAchievements
    .filter((achievement) => CV_CERTIFICATE_IDS.includes(achievement.id))
    .sort((a, b) => CV_CERTIFICATE_IDS.indexOf(a.id) - CV_CERTIFICATE_IDS.indexOf(b.id))
    .map(({ title, issuer, date }) => ({ name: title, issuer, year: date })),

  volunteering: communityActivities
    .filter((activity) => activity.status === "completed")
    .map(({ role, title, audience, location }) => ({ role, title, audience, location })),

  languages: profileData.languages,
}

/**
 * The shape both /cv and /resume components render against. Defined
 * independently of `cvData`'s literal type — `getSiteContent("cv")` returns
 * this same (schema-parsed, optional-field) shape when content comes from
 * Supabase instead of this static fallback, and components must accept both.
 */
export type CVData = {
  personal: PersonalInfo
  summary: string
  experience: ExperienceItem[]
  education: EducationItem[]
  skills: SkillGroup[]
  projects: ProjectItem[]
  /** Optional so older admin-managed CV rows without these sections still parse. */
  certifications?: CertificationItem[]
  volunteering?: VolunteeringItem[]
  languages: LanguageItem[]
}
