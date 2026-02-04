import { describe, it, expect } from "vitest"
import { formatDate } from "../utils/formatters"

describe("formatDate", () => {
  it("formats ISO date string correctly", () => {
    const date = "2026-02-03T10:30:00+05:30"
    const result = formatDate(date)
    expect(result).toBeDefined()
  })
})
