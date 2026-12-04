import React from "react"
import Link from "next/link"
import { ChevronDown } from "lucide-react"
import { cn } from "@/src/lib/utils/utils"
import type { Project } from "@/src/lib/types"

interface Hop {
    label: string
    where: React.ReactNode
    /** Mono where the location is literally code (a path, a port). */
    whereIsCode?: boolean
    detail: React.ReactNode
}

/** Tables a login touches, shown first; the rest are counted, not listed. */
const LOGIN_TABLES = [
    "users",
    "refresh_tokens",
    "revoked_tokens",
    "mfa_recovery_codes",
    "login_history",
    "audit_logs",
]

const RESPONSE_LINES = [
    "HTTP/1.1 200 OK",
    "{",
    '  "accessToken":  "eyJhbGci…",',
    '  "refreshToken": "d290f1ee…",',
    '  "tokenType":    "Bearer",',
    '  "expiresIn":    900',
    "}",
]

const inlineCode = "font-mono text-[0.8125rem] text-fg"

/**
 * The layers a login passes through, outermost first, then the way back
 * out. Every label and detail comes from the project's data (endpoints,
 * solutions, tables); only the response body is illustrative, and the
 * caption says so.
 */
function buildHops(project: Project) {
    const [login, , mfa] = project.apiEndpoints ?? []
    if (!login) return null

    const tables = project.dataModel ?? []
    const shown = LOGIN_TABLES.filter((t) => tables.includes(t))
    const more = tables.length - shown.length

    const layers: Hop[] = [
        {
            label: "Request",
            where: `${login.method} ${login.path}`,
            whereIsCode: true,
            detail: (
                <p>
                    From any client, including the sample todoapi on{" "}
                    <code className={inlineCode}>:8082</code> that runs on
                    AuthHub&apos;s JWTs.
                </p>
            ),
        },
        {
            label: "Security filters",
            where: "rate limit, Spring Security",
            detail: (
                <p>
                    Every request passes a per-client rate-limiting filter and
                    the Spring Security chain. {project.solutions?.[0]}.
                </p>
            ),
        },
        {
            label: "Auth service",
            where: "security-api :8080",
            whereIsCode: true,
            detail: (
                <p>
                    {login.description}.
                    {mfa && (
                        <>
                            {" "}
                            With MFA on, login continues at{" "}
                            <code className={inlineCode}>
                                {mfa.method} {mfa.path}
                            </code>
                            .
                        </>
                    )}
                </p>
            ),
        },
        {
            label: "PostgreSQL",
            where: "Flyway-owned schema",
            detail: (
                <>
                    <ul
                        aria-label="Tables a login touches"
                        className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-fg-secondary"
                    >
                        {shown.map((t) => (
                            <li key={t}>{t}</li>
                        ))}
                        {more > 0 && (
                            <li className="font-sans text-fg-muted">
                                +{more} more tables
                            </li>
                        )}
                    </ul>
                    {project.solutions?.[2] && (
                        <p className="mt-2">{project.solutions[2]}.</p>
                    )}
                </>
            ),
        },
    ]

    const response: Hop = {
        label: "Response",
        where: (
            <>
                <span className="text-success">200</span> OK
            </>
        ),
        whereIsCode: true,
        detail: (
            <pre className="overflow-x-auto rounded-lg bg-surface-code px-3 py-2.5 font-mono text-xs leading-relaxed text-surface-code-foreground">
                {RESPONSE_LINES.join("\n")}
            </pre>
        ),
    }

    return { layers, response }
}

/** Load sequence: the request lights each layer inward, then the response. */
const STEP = 0.32
const FIRST = 0.35

function HopDetails({ hop, open }: { hop: Hop; open?: boolean }) {
    return (
        <details name="request-path" open={open} className="group">
            <summary className="flex min-h-11 cursor-pointer list-none items-center gap-3 rounded-md px-2.5 py-1.5 transition-colors hover:bg-surface-hover [&::-webkit-details-marker]:hidden">
                {/* Stacked on phones so neither the label nor its location
                    has to wrap or truncate. */}
                <span className="flex min-w-0 flex-1 flex-col sm:flex-row sm:items-baseline sm:gap-3">
                    <span className="text-sm font-medium text-fg">
                        {hop.label}
                    </span>
                    <span
                        className={cn(
                            "truncate text-xs text-fg-muted sm:ml-auto sm:text-right",
                            hop.whereIsCode && "font-mono",
                        )}
                    >
                        {hop.where}
                    </span>
                </span>
                <ChevronDown
                    size={14}
                    aria-hidden
                    className="shrink-0 text-fg-muted transition-transform group-open:rotate-180 motion-reduce:transition-none"
                />
            </summary>
            <div className="max-w-prose px-2.5 pb-3 pt-0.5 text-sm leading-relaxed text-fg-secondary">
                {hop.detail}
            </div>
        </details>
    )
}

/**
 * The home page's one bold element: AuthHub's login drawn as the layers
 * it actually passes through. The filter chain wraps the service, which
 * wraps the database, so each layer is a frame inside the one before it;
 * the response leaves through the bottom of the outermost frame.
 *
 * Server-rendered with native `<details name>`: exclusive expand/collapse
 * and keyboard support with no client JavaScript. The details are siblings
 * of the inner frames, never ancestors, so opening one never hides another
 * layer. Frames light once on load (CSS only); reduced motion renders them
 * already lit.
 */
export function RequestPath({ project }: { project?: Project }) {
    const hops = project ? buildHops(project) : null
    if (!project || !hops) return null

    const name = project.title.split("—")[0].trim()
    const { layers, response } = hops

    // Built inside-out so each frame can wrap the next one in.
    const nested = layers.reduceRight<React.ReactNode>(
        (inner, hop, depth) => (
            <div
                style={{ animationDelay: `${FIRST + depth * STEP}s` }}
                className={cn(
                    "animate-frame-on rounded-xl border border-brand/35 pb-1.5 pl-2.5 pr-1.5 pt-0.5 motion-reduce:animate-none sm:pb-2 sm:pl-5 sm:pr-2",
                    depth % 2 === 0 ? "bg-surface" : "bg-background",
                    depth === 0 && "rounded-2xl",
                )}
            >
                <HopDetails hop={hop} open={depth === 0} />
                {inner}
                {depth === 0 && (
                    <div
                        style={{
                            animationDelay: `${FIRST + layers.length * STEP}s`,
                        }}
                        className="-ml-1 mt-2 animate-frame-on rounded-xl border border-dashed border-brand/35 motion-reduce:animate-none sm:-ml-3"
                    >
                        <HopDetails hop={response} />
                    </div>
                )}
            </div>
        ),
        null,
    )

    return (
        <figure aria-labelledby="request-path-title">
            <div className="mb-3 flex items-baseline justify-between gap-4">
                <h2
                    id="request-path-title"
                    className="text-sm font-semibold text-fg"
                >
                    {`How a login moves through ${name}`}
                </h2>
                <Link
                    href={`/projects/${project.slug}`}
                    aria-label={`${name} case study`}
                    className="inline-flex min-h-11 shrink-0 items-center text-sm font-medium text-brand transition-colors hover:text-brand-hover"
                >
                    Case study
                </Link>
            </div>

            {nested}

            <figcaption className="mt-3 text-xs leading-relaxed text-fg-muted">
                Each frame runs inside the one around it. Endpoints, filters and
                tables are from the {name} codebase; the response body is
                illustrative.
            </figcaption>
        </figure>
    )
}
