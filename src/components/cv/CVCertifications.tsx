import { Award, HeartHandshake } from "lucide-react"
import { CVSection } from "./CVSection"
import type { CVData } from "@/data/cv-data"

export function CVCertifications({ cv }: { cv: CVData }) {
    const certifications = cv.certifications ?? []
    const volunteering = cv.volunteering ?? []

    return (
        <>
            {certifications.length > 0 && (
                <CVSection title="Certifications" icon={Award}>
                    <ul className="space-y-2.5">
                        {certifications.map((cert) => (
                            <li
                                key={`${cert.issuer}-${cert.name}`}
                                className="flex flex-col"
                            >
                                <span className="text-[13px] font-bold text-slate-800">
                                    {cert.name}
                                </span>
                                <span className="text-[11px] text-slate-500">
                                    {cert.issuer} · {cert.year}
                                </span>
                            </li>
                        ))}
                    </ul>
                </CVSection>
            )}

            {volunteering.length > 0 && (
                <CVSection title="Volunteering" icon={HeartHandshake}>
                    <ul className="space-y-2.5">
                        {volunteering.map((item) => (
                            <li key={item.title} className="flex flex-col">
                                <span className="text-[13px] font-bold text-slate-800">
                                    {item.role}
                                </span>
                                <span className="text-[12px] text-slate-600">
                                    “{item.title}”
                                </span>
                                <span className="text-[11px] text-slate-500">
                                    For {item.audience} · {item.location}
                                </span>
                            </li>
                        ))}
                    </ul>
                </CVSection>
            )}
        </>
    )
}
