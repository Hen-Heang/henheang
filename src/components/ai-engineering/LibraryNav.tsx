import Link from "next/link"
import labDocs from "@/data/lab-docs.json"

export type LibraryNavKey = "library" | "prompts" | "snippets"

const items: { key: LibraryNavKey | "lab"; label: string; href: string }[] = [
    { key: "library", label: "AI Library", href: "/ai-engineering" },
    { key: "prompts", label: "Prompts", href: "/ai-engineering/prompts" },
    { key: "snippets", label: "Snippets", href: "/ai-engineering/snippets" },
    { key: "lab", label: "Engineering Lab", href: labDocs.url },
]

/**
 * AI Library sub-navigation for mobile. A horizontally scrollable single row:
 * labels never clip, since overflow scrolls instead of wrapping. On desktop the
 * persistent LibrarySidebar lists the same destinations.
 */
export function LibraryNav({ active }: { active: LibraryNavKey }) {
    return (
        <nav aria-label="AI Library sections" className="mb-6 -mx-1 flex gap-1 overflow-x-auto px-1 pb-1 lg:hidden">
            {items.map((item) => {
                const isActive = item.key === active
                return (
                    <Link
                        key={item.key}
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                            isActive
                                ? "bg-brand text-brand-foreground"
                                : "text-fg-secondary hover:bg-surface-hover hover:text-fg"
                        }`}
                    >
                        {item.label}
                    </Link>
                )
            })}
        </nav>
    )
}
