import { expect, test } from "@playwright/test"
import labDocs from "../data/lab-docs.json"

// The Engineering Lab moved to its own docs site. Old /lab addresses must keep working by
// sending readers to the matching page there.
test.describe("Engineering Lab redirects", () => {
    const cases: [string, string][] = [
        ["/lab", labDocs.url],
        ["/lab/backend", `${labDocs.url}/lab/backend/roadmap`],
        ["/lab/backend/rest-api-design-fundamentals", `${labDocs.url}/lab/backend/rest-api-design-fundamentals`],
        ["/lab/devops/labs/dockerize-spring-boot", `${labDocs.url}/lab/devops/labs/dockerize-spring-boot`],
        ["/lab/handbook", `${labDocs.url}/lab/handbook/01-foundations`],
        ["/lab/library", labDocs.url],
    ]

    for (const [from, to] of cases) {
        test(`${from} redirects to the docs site`, async ({ request }) => {
            const response = await request.get(from, { maxRedirects: 0 })
            expect(response.status()).toBe(308)
            expect(response.headers()["location"].replace(/\/$/, "")).toBe(to)
        })
    }
})
