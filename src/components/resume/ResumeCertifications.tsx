import { ResumeSection } from "./ResumeSection"
import type { CVData } from "@/data/cv-data"

/** Certifications and volunteering — plain text lines for ATS parsing. */
export function ResumeCertifications({ cv }: { cv: CVData }) {
    const certifications = cv.certifications ?? []
    const volunteering = cv.volunteering ?? []

    return (
        <>
            {certifications.length > 0 && (
                <ResumeSection title="CERTIFICATIONS">
                    <ul className="space-y-0.5">
                        {certifications.map((cert) => (
                            <li
                                key={`${cert.issuer}-${cert.name}`}
                                className="text-[10.5px] leading-[1.4] text-black"
                            >
                                <span className="font-semibold">
                                    {cert.name}
                                </span>{" "}
                                — {cert.issuer}, {cert.year}
                            </li>
                        ))}
                    </ul>
                </ResumeSection>
            )}

            {volunteering.length > 0 && (
                <ResumeSection title="VOLUNTEERING">
                    <ul className="space-y-0.5">
                        {volunteering.map((item) => (
                            <li
                                key={item.title}
                                className="text-[10.5px] leading-[1.4] text-black"
                            >
                                <span className="font-semibold">
                                    {item.role}
                                </span>
                                , “{item.title}” — for {item.audience},{" "}
                                {item.location}
                            </li>
                        ))}
                    </ul>
                </ResumeSection>
            )}
        </>
    )
}
