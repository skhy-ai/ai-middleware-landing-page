import { describe, expect, it } from "vitest";

import { interestSchema, toSignupRow } from "@/lib/interest";

describe("Express interest form rules", () => {
  it("accepts a complete submission and stores the email lower-cased", () => {
    const parsed = interestSchema.safeParse({
      email: "  Priya@Company.com  ",
      name: " Priya Raman ",
      role: "ML / AI engineer",
      useCase: "Route image tasks to a hosted model.",
    });

    expect(parsed.success).toBe(true);
    if (!parsed.success) return;

    expect(toSignupRow(parsed.data)).toEqual({
      email: "priya@company.com",
      name: "Priya Raman",
      role: "ML / AI engineer",
      use_case: "Route image tasks to a hosted model.",
    });
  });

  it("accepts email-only submissions and stores blanks as null", () => {
    const parsed = interestSchema.safeParse({ email: "a@b.co", name: "", role: "", useCase: "" });

    expect(parsed.success).toBe(true);
    if (!parsed.success) return;

    expect(toSignupRow(parsed.data)).toEqual({
      email: "a@b.co",
      name: null,
      role: null,
      use_case: null,
    });
  });

  it.each([
    ["", "email is required"],
    ["   ", "whitespace-only email is rejected"],
    ["not-an-email", "email must be a valid address"],
    ["a@b", "email without a dot is rejected"],
    [`x${"y".repeat(251)}@z.com`, "email is capped at 255 characters"],
    [`user${"@".repeat(240)}.com`, "email with an @ inside the local part is rejected"],
  ])("rejects %s (%s)", (email) => {
    expect(interestSchema.safeParse({ email }).success).toBe(false);
  });

  it("enforces the stored column length limits", () => {
    expect(interestSchema.safeParse({ email: "a@b.co", name: "n".repeat(101) }).success).toBe(false);
    expect(interestSchema.safeParse({ email: "a@b.co", role: "r".repeat(61) }).success).toBe(false);
    expect(interestSchema.safeParse({ email: "a@b.co", useCase: "u".repeat(501) }).success).toBe(false);

    expect(interestSchema.safeParse({ email: "a@b.co", name: "n".repeat(100) }).success).toBe(true);
    expect(interestSchema.safeParse({ email: "a@b.co", useCase: "u".repeat(500) }).success).toBe(true);
  });

  it("trims the message without changing its content", () => {
    const parsed = interestSchema.safeParse({ email: "a@b.co", useCase: "  expose a task API  " });

    expect(parsed.success).toBe(true);
    if (!parsed.success) return;

    expect(toSignupRow(parsed.data).use_case).toBe("expose a task API");
  });
});
