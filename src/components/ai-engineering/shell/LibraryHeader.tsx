"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"

/** Crumb labels for the AI Library's own segments; anything else is a slug shown as a title. */
const LABELS: Record<string, string> = {
    prompts: "Prompts",
    snippets: "Snippets",
}

function slugToTitle(slug: string): string {
    return decodeURIComponent(slug)
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ")
}

export function LibraryHeader({
    menuOpen,
    onMenuToggle,
    menuButtonRef,
}: {
    menuOpen: boolean
    onMenuToggle: () => void
    menuButtonRef?: React.RefObject<HTMLButtonElement | null>
}) {
    const pathname = usePathname()
    const [, ...segments] = pathname.split("/").filter(Boolean)
    const crumbs = segments.map((seg, i) => {
        if (seg === "articles") return { label: "Articles", href: null }
        if (LABELS[seg])
            return {
                label: LABELS[seg],
                href: `/ai-engineering/${segments.slice(0, i + 1).join("/")}`,
            }
        return { label: slugToTitle(seg), href: null }
    })

    return (
        <header className="sticky top-0 z-40 flex h-14 items-center justify-between gap-3 border-b border-border bg-background/80 px-4 backdrop-blur-md md:px-6">
            <div className="flex min-w-0 items-center gap-3">
                <button
                    ref={menuButtonRef}
                    type="button"
                    onClick={onMenuToggle}
                    aria-label={menuOpen ? "Close library menu" : "Open library menu"}
                    aria-expanded={menuOpen}
                    className="flex h-11 w-11 items-center justify-center rounded-lg border border-border text-fg-secondary transition-colors hover:border-border-strong hover:text-fg lg:hidden"
                >
                    {menuOpen ? (
                        <X size={16} aria-hidden="true" />
                    ) : (
                        <Menu size={16} aria-hidden="true" />
                    )}
                </button>

                <nav
                    aria-label="Breadcrumb"
                    className="flex min-w-0 items-center gap-1.5 font-mono text-base text-fg-muted lg:text-sm"
                >
                    <Link
                        href="/ai-engineering"
                        className="shrink-0 transition-colors hover:text-fg"
                    >
                        ai-library
                    </Link>
                    {crumbs.map((crumb, i) => (
                        <span
                            key={i}
                            className="flex min-w-0 items-center gap-1.5 first:shrink-0"
                        >
                            <span className="text-border-strong">/</span>
                            {crumb.href && i < crumbs.length - 1 ? (
                                <Link
                                    href={crumb.href}
                                    className="shrink-0 transition-colors hover:text-fg"
                                >
                                    {crumb.label}
                                </Link>
                            ) : (
                                <span className="truncate text-fg-secondary">
                                    {crumb.label}
                                </span>
                            )}
                        </span>
                    ))}
                </nav>
            </div>

            <div className="flex shrink-0 items-center gap-4">
                <span className="hidden items-center gap-1.5 font-mono text-sm text-fg-muted sm:flex lg:text-xs">
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                    </span>
                    always building
                </span>
                <Link
                    href="/"
                    className="rounded-lg border border-border px-2.5 py-1 font-mono text-sm text-fg-secondary transition-colors hover:border-border-strong hover:text-fg lg:text-xs"
                >
                    exit library
                </Link>
            </div>
        </header>
    )
}
