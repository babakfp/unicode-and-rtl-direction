import { expect, test } from "vitest"
import { determineDirAttribute } from "./main"

test("Arabic Small Fatha", () => {
    expect(determineDirAttribute("َ")).toBe("rtl")
})
test("Arabic Small Fatha on Dotted Circle", () => {
    expect(determineDirAttribute("◌َ")).toBe("rtl")
})
test("Arabic Letter Beh", () => {
    expect(determineDirAttribute("ب")).toBe("auto")
})
test("A", () => {
    expect(determineDirAttribute("A")).toBe("auto")
})
test("Space", () => {
    expect(determineDirAttribute(" ")).toBe("auto")
})
test("Full Stop", () => {
    expect(determineDirAttribute(".")).toBe("auto")
})
