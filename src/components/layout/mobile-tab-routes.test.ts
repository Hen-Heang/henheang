import { describe, expect, it } from "vitest"
import { isTabActive, MORE_ROUTES } from "./mobile-tab-routes"

const HOME = ["/"]
const WORK = ["/projects"]
const RESUME = ["/resume", "/cv"]

describe("isTabActive", () => {
    it("marks Home only on the homepage", () => {
        expect(isTabActive("/", HOME)).toBe(true)
        expect(isTabActive("/about", HOME)).toBe(false)
        expect(isTabActive("/projects/axio", HOME)).toBe(false)
    })

    it("marks Work on the project list and every case study", () => {
        expect(isTabActive("/projects", WORK)).toBe(true)
        expect(isTabActive("/projects/", WORK)).toBe(true)
        expect(isTabActive("/projects/axio", WORK)).toBe(true)
        expect(isTabActive("/projectsx", WORK)).toBe(false)
    })

    it("marks Resume on both resume views", () => {
        expect(isTabActive("/resume", RESUME)).toBe(true)
        expect(isTabActive("/cv", RESUME)).toBe(true)
    })

    it("never treats the homepage as a More route", () => {
        expect(MORE_ROUTES.some((r) => isTabActive("/", [r]))).toBe(false)
        expect(MORE_ROUTES.some((r) => isTabActive("/journey", [r]))).toBe(true)
    })
})
