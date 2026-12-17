"use client"

import type { RefObject } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
    BriefcaseBusiness,
    FileText,
    House,
    MoreHorizontal,
    UserRound,
} from "lucide-react"
import { isTabActive, MORE_ROUTES } from "./mobile-tab-routes"

const TABS = [
    { label: "Home", href: "/", match: ["/"], icon: House },
    {
        label: "Work",
        href: "/projects",
        match: ["/projects"],
        icon: BriefcaseBusiness,
    },
    { label: "About", href: "/about", match: ["/about"], icon: UserRound },
    // Resume is the page recruiters look for first, so it gets a tab; Lab
    // lives in the "More" sheet with the rest of the navigation.
    {
        label: "Resume",
        href: "/resume",
        match: ["/resume", "/cv"],
        icon: FileText,
    },
] as const

interface MobileTabBarProps {
    onMore: () => void
    moreButtonRef: RefObject<HTMLButtonElement | null>
    moreActive?: boolean
}

const itemBase =
    "relative flex min-h-[var(--tabbar-item-h)] flex-col items-center justify-center gap-0.5 rounded-[1.125rem] px-1 text-[0.6875rem] font-medium leading-none tracking-tight transition-[color,background-color,transform] duration-200 active:scale-[0.94] motion-reduce:active:scale-100 landscape-short:flex-row landscape-short:gap-1.5 landscape-short:text-xs"
const itemOn =
    "bg-fg/[0.06] text-brand dark:bg-white/[0.09]"
const itemOff = "text-fg-secondary hover:text-fg"

/**
 * Floating iOS-style tab bar for narrow screens (hidden from lg up).
 *
 * Exactly one destination is marked current: Home on "/", Work on the
 * project list and every case study, About, Resume (and /cv). "More" is a
 * button, not a page, so it never takes aria-current; it only looks selected
 * while its sheet is open or on a page that is reachable from that sheet
 * (Journey, Contact).
 */
export function MobileTabBar({
    onMore,
    moreButtonRef,
    moreActive = false,
}: MobileTabBarProps) {
    const pathname = usePathname() ?? "/"
    const onMoreRoute = MORE_ROUTES.some((route) =>
        isTabActive(pathname, [route]),
    )
    const moreSelected = moreActive || onMoreRoute

    return (
        <nav
            aria-label="Mobile navigation"
            data-tab-bar
            className="glass-surface fixed bottom-[calc(var(--tabbar-offset)+env(safe-area-inset-bottom,0px))] left-1/2 z-[120] w-[calc(100%-2*max(0.75rem,env(safe-area-inset-left,0px),env(safe-area-inset-right,0px)))] max-w-md -translate-x-1/2 rounded-[1.625rem] border border-[color:var(--glass-border)] p-[var(--tabbar-pad)] shadow-[0_8px_28px_-10px_rgb(0_0_0_/0.28)] transition-[opacity,transform] duration-200 motion-reduce:transition-none lg:hidden landscape-short:max-w-lg"
        >
            <div className="grid grid-cols-5 items-stretch gap-0.5">
                {TABS.map((tab) => {
                    const active = isTabActive(pathname, tab.match)
                    const Icon = tab.icon
                    return (
                        <Link
                            key={tab.label}
                            href={tab.href}
                            aria-current={active ? "page" : undefined}
                            data-active={active || undefined}
                            className={`${itemBase} ${active ? itemOn : itemOff}`}
                        >
                            <Icon
                                size={21}
                                strokeWidth={active ? 2.1 : 1.75}
                                aria-hidden="true"
                                className="landscape-short:size-[18px]"
                            />
                            <span>{tab.label}</span>
                        </Link>
                    )
                })}
                <button
                    ref={moreButtonRef}
                    type="button"
                    onClick={onMore}
                    aria-label="More navigation"
                    aria-expanded={moreActive}
                    aria-haspopup="dialog"
                    data-active={moreSelected || undefined}
                    className={`${itemBase} ${moreSelected ? itemOn : itemOff}`}
                >
                    <MoreHorizontal
                        size={21}
                        strokeWidth={moreSelected ? 2.1 : 1.75}
                        aria-hidden="true"
                        className="landscape-short:size-[18px]"
                    />
                    <span>More</span>
                </button>
            </div>
        </nav>
    )
}
