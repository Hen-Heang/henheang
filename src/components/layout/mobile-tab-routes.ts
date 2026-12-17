/** Routes reachable from the tab bar's "More" sheet rather than a tab. */
export const MORE_ROUTES = ["/journey", "/contact"] as const

/** Drop a trailing slash so "/projects/" matches like "/projects". */
function normalize(pathname: string): string {
    return pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname
}

/**
 * True when `pathname` is one of `match` or nested under one. "/" only
 * matches itself; otherwise every page would count as Home.
 */
export function isTabActive(pathname: string, match: readonly string[]): boolean {
    const path = normalize(pathname)
    return match.some((item) =>
        item === "/" ? path === "/" : path === item || path.startsWith(`${item}/`),
    )
}
