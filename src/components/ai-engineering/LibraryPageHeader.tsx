"use client"

import type { ReactNode } from "react"
import { motion } from "motion/react"
import { subtleDuration, subtleEase } from "@/src/lib/utils/animations"

export type LibraryAccent = "brand" | "success" | "warning"

const accentText: Record<LibraryAccent, string> = { brand: "text-brand", success: "text-success", warning: "text-warning" }

/** Page header for the AI Library: label, title, description, and an accent colour. */
export function LibraryPageHeader({
    label,
    title,
    description,
    accent,
    bare = false,
    children,
}: {
    label: string
    title: string
    description: string
    accent: LibraryAccent
    /** Drop the divider and outer spacing when a parent already frames the header. */
    bare?: boolean
    children?: ReactNode
}) {
    return (
        <motion.section
            initial={{ opacity: 0.85, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: subtleDuration, ease: subtleEase }}
            className={bare ? "" : "mb-8 border-b border-border pb-8"}
        >
            <span className={`font-mono text-sm font-semibold uppercase tracking-[0.18em] ${accentText[accent]}`}>{label}</span>
            <h1 className="mt-2 max-w-2xl text-3xl font-bold tracking-tight text-fg md:text-4xl">{title}</h1>
            <p className="mt-3 max-w-xl text-base leading-6 text-fg-secondary">{description}</p>
            {children}
        </motion.section>
    )
}
