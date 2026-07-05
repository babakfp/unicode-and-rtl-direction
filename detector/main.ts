import bidiClassMap from "@unicode/unicode-17.0.0/Bidi_Class/index.js"
import arabicExtRegex from "@unicode/unicode-17.0.0/Script_Extensions/Arabic/regex.js"

type BidiClass =
    | "Arabic_Letter"
    | "Arabic_Number"
    | "Boundary_Neutral"
    | "Common_Separator"
    | "European_Number"
    | "European_Separator"
    | "European_Terminator"
    | "First_Strong_Isolate"
    | "Left_To_Right"
    | "Left_To_Right_Embedding"
    | "Left_To_Right_Isolate"
    | "Left_To_Right_Override"
    | "Nonspacing_Mark"
    | "Other_Neutral"
    | "Paragraph_Separator"
    | "Pop_Directional_Format"
    | "Pop_Directional_Isolate"
    | "Right_To_Left"
    | "Right_To_Left_Embedding"
    | "Right_To_Left_Isolate"
    | "Right_To_Left_Override"
    | "Segment_Separator"
    | "White_Space"

type Dir = "rtl" | "auto"

export const determineDirAttribute = (text: string): Dir => {
    let dir: Dir = "auto"

    for (const char of text) {
        const codePoint = char.codePointAt(0)
        if (codePoint === undefined) continue

        const bidiType: BidiClass =
            (bidiClassMap.get(codePoint) as BidiClass | undefined)
            || "Other_Neutral"

        if (
            ["Arabic_Letter", "Right_To_Left", "Left_To_Right"].includes(
                bidiType,
            )
        ) {
            return "auto"
        }
    }

    for (const char of text) {
        const codePoint = char.codePointAt(0)
        if (codePoint === undefined) continue

        const bidiType: BidiClass =
            (bidiClassMap.get(codePoint) as BidiClass | undefined)
            || "Other_Neutral"
        console.log(bidiType)

        if (
            ["Other_Neutral", "White_Space", "Common_Separator"].includes(
                bidiType,
            )
        ) {
            continue
        }

        if (bidiType !== "Nonspacing_Mark") {
            break
        }

        if (arabicExtRegex.test(char)) {
            dir = "rtl"
        }
    }

    return dir
}

console.log(determineDirAttribute("1"))
console.log(determineDirAttribute("۱"))

// console.log(determineDirAttribute("‫"))
// console.log(determineDirAttribute(" "))
// console.log(determineDirAttribute("."))
// console.log(determineDirAttribute("m"))
// console.log(determineDirAttribute("ب"))
// console.log(determineDirAttribute("ﹻ"))
// console.log(determineDirAttribute("ِ"))
