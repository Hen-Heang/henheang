import React from "react"

/**
 * Renders a short headline so it only wraps at sensible points:
 * - a list separated by " · " breaks between items, never inside one, so
 *   "Backend Systems · Digital Payments · AI Engineering" can't strand "AI";
 * - hyphenated words (e.g. "AI-Assisted") stay on one line instead of
 *   breaking as "AI-" / "Assisted".
 * The text content is unchanged — only the wrapping opportunities are.
 */
export function KeepHyphenated({ text }: { text: string }) {
    const items = text.split(" · ")
    if (items.length > 1) {
        return (
            <>
                {items.map((item, index) => (
                    <React.Fragment key={`${item}-${index}`}>
                        {index > 0 && " · "}
                        <span className="whitespace-nowrap">{item}</span>
                    </React.Fragment>
                ))}
            </>
        )
    }

    const words = text.split(" ")
    return (
        <>
            {words.map((word, index) => (
                <React.Fragment key={`${word}-${index}`}>
                    {index > 0 && " "}
                    {word.includes("-") ? <span className="whitespace-nowrap">{word}</span> : word}
                </React.Fragment>
            ))}
        </>
    )
}
