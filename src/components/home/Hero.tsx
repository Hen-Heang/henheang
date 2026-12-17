import Link from "next/link"
import { ArrowUpRight, FileText, Mail } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "@/src/components/icons/social"
import { Container } from "@/src/components/system/Container"
import { RequestPath } from "@/src/components/home/RequestPath"
import { KeepHyphenated } from "@/src/components/system/KeepHyphenated"
import {
    primaryAction,
    secondaryAction,
} from "@/src/components/system/actionStyles"
import { positioning } from "@/src/lib/content/positioning"
import { cn } from "@/src/lib/utils/utils"
import { hasLiveLink } from "@/src/lib/utils/project-status"
import type { Project } from "@/src/lib/types"
import type { ProfileContentParsed } from "@/src/lib/schemas/content"

const socialLink =
    "inline-flex min-h-11 items-center gap-1.5 text-fg-secondary transition-colors hover:text-fg"

/**
 * First screen. The copy column stays quiet and static; the one bold,
 * animated element is AuthHub's request path beside it, which is why it
 * gets the wider column.
 */
export function Hero({
    profile,
    projects,
}: {
    profile: ProfileContentParsed
    projects: Project[]
}) {
    const authhub = projects.find((p) => p.slug === "authhub")
    const visibleProjects = projects.filter((p) => !p.hidden)
    const liveCount = visibleProjects.filter(hasLiveLink).length
    // Every stat is countable from the projects list, so a reviewer can
    // verify it by scrolling down — no unverifiable "100%" claims.
    const stats = [
        { value: profile.yearsExperience, label: "Years Exp" },
        { value: String(visibleProjects.length), label: "Projects" },
        { value: String(liveCount), label: "Live Sites" },
    ]

    return (
        <section className="pb-12 pt-6 sm:pt-14 md:pb-16 md:pt-20 landscape-short:!pb-8 landscape-short:!pt-4">
            <Container>
                <div className="grid items-start gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-14">
                    <div className="flex max-w-xl flex-col items-start lg:col-span-5">
                        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-fg-secondary">
                            <span>Based in {profile.location}</span>
                            <span className="inline-flex items-center gap-1.5 text-fg-muted">
                                {profile.available && (
                                    <span
                                        className="h-1.5 w-1.5 rounded-full bg-success"
                                        aria-hidden
                                    />
                                )}
                                {profile.available
                                    ? "Open to opportunities"
                                    : "Currently not looking"}
                            </span>
                        </p>

                        <div className="mt-4 sm:mt-5">
                            <h1 className="text-balance text-hero text-fg landscape-short:text-[2.75rem]">
                                {profile.name}
                            </h1>
                        </div>

                        <p className="mt-3 text-[1.1875rem] font-semibold leading-snug text-fg sm:mt-4 sm:text-xl">
                            {positioning.title}
                            <span className="block font-medium text-fg-secondary">
                                <KeepHyphenated
                                    text={positioning.specialization}
                                />
                            </span>
                        </p>

                        <p className="mt-5 text-pretty text-[1.0625rem] leading-relaxed text-fg sm:mt-6 sm:text-lg">
                            {positioning.description}
                        </p>

                        {/* A labelled list for assistive tech, set as a plain
                            comma-separated line. */}
                        <ul
                            aria-label="Core backend technologies"
                            className="mt-3 flex flex-wrap text-sm text-fg-muted"
                        >
                            {positioning.coreStack.map((tech, i) => (
                                <li key={tech} className="whitespace-pre">
                                    {tech}
                                    {i < positioning.coreStack.length - 1 &&
                                        ", "}
                                </li>
                            ))}
                        </ul>

                        {/* Phones: the long supporting paragraph moves below the
                            actions and stats so the primary button is in the
                            first screen. DOM order (and reading order) is unchanged. */}
                        <p className="order-1 mt-6 text-[0.9375rem] leading-relaxed text-fg-secondary sm:order-none sm:mt-4 sm:text-base sm:text-fg-muted">
                            {positioning.supporting}
                        </p>

                        <div className="mt-7 w-full sm:mt-8">
                            <div className="flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                                <Link
                                    href="#work"
                                    className={cn(
                                        primaryAction,
                                        "w-full sm:w-auto",
                                    )}
                                >
                                    View Selected Work
                                </Link>
                                <Link
                                    href="/resume"
                                    className={cn(
                                        secondaryAction,
                                        "w-full sm:w-auto",
                                    )}
                                >
                                    <FileText size={15} aria-hidden />
                                    <span>Resume & Skills</span>
                                </Link>
                            </div>
                            <div className="mt-2 flex flex-wrap items-center gap-x-5 text-sm font-medium">
                                <Link href="/contact" className={socialLink}>
                                    <Mail size={15} aria-hidden />
                                    <span>Contact</span>
                                </Link>
                                <a
                                    href={profile.socialLinks.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={socialLink}
                                    aria-label="View Hen Heang on GitHub (opens in a new tab)"
                                >
                                    <GithubIcon size={15} />
                                    <span>GitHub</span>
                                    <ArrowUpRight
                                        size={13}
                                        aria-hidden
                                        className="text-fg-muted"
                                    />
                                </a>
                                {profile.socialLinks.linkedin && (
                                    <a
                                        href={profile.socialLinks.linkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={socialLink}
                                        aria-label="View Hen Heang on LinkedIn (opens in a new tab)"
                                    >
                                        <LinkedinIcon size={15} />
                                        <span>LinkedIn</span>
                                        <ArrowUpRight
                                            size={13}
                                            aria-hidden
                                            className="text-fg-muted"
                                        />
                                    </a>
                                )}
                            </div>
                        </div>

                        <dl className="mt-6 flex w-full flex-wrap gap-x-8 gap-y-2 border-t border-border pt-4">
                            {stats.map((stat) => (
                                <div
                                    key={stat.label}
                                    className="flex flex-row-reverse items-baseline justify-end gap-2"
                                >
                                    <dt className="text-sm text-fg-muted">
                                        {stat.label}
                                    </dt>
                                    <dd className="text-lg font-semibold tabular-nums text-fg">
                                        {stat.value}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </div>

                    <div className="min-w-0 lg:col-span-7">
                        <RequestPath project={authhub} />
                    </div>
                </div>
            </Container>
        </section>
    )
}
