import { describe, expect, it } from "vitest";

import {
  interestSchema,
  toSignupRow,
  WAITLIST_RECIPIENT_EMAIL,
  LAUNCH_DATE_LABEL,
  buildWaitlistMailtoUrl,
  WHATSAPP_CONTACTS,
} from "@/lib/interest";

describe("Express interest and waitlist form rules", () => {
  it("defines the correct waitlist recipient and launch date", () => {
    expect(WAITLIST_RECIPIENT_EMAIL).toBe("contact@middleware.io");
    expect(LAUNCH_DATE_LABEL).toBe("Jan 15, 2027");
  });

  it("configures official WhatsApp connect contact numbers for India, Malaysia, and US", () => {
    expect(WHATSAPP_CONTACTS).toHaveLength(3);
    const numbers = WHATSAPP_CONTACTS.map((c) => c.number);
    expect(numbers).toContain("+91-933519-3489");
    expect(numbers).toContain("+60-111-637-0315");
    expect(numbers).toContain("+1-817-616-4295");

    for (const contact of WHATSAPP_CONTACTS) {
      expect(contact.url).toContain(`wa.me/${contact.cleanNumber}`);
    }
  });

  it("builds a pre-filled mailto URL targeting contact@middleware.io with Jan 15 2027 in subject", () => {
    const url = buildWaitlistMailtoUrl({
      email: "engineer@company.com",
      name: "Alex Vance",
      role: "Platform / infra",
      useCase: "Orchestrate 22 task pipelines with Vidur",
    });

    expect(url).toContain("mailto:contact@middleware.io");
    expect(url).toContain("Jan%2015%202027");
    expect(url).toContain("engineer%40company.com");
    expect(url).toContain("Alex%20Vance");
  });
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
    expect(interestSchema.safeParse({ email: "a@b.co", name: "n".repeat(101) }).success).toBe(
      false,
    );
    expect(interestSchema.safeParse({ email: "a@b.co", role: "r".repeat(61) }).success).toBe(false);
    expect(interestSchema.safeParse({ email: "a@b.co", useCase: "u".repeat(501) }).success).toBe(
      false,
    );

    expect(interestSchema.safeParse({ email: "a@b.co", name: "n".repeat(100) }).success).toBe(true);
    expect(interestSchema.safeParse({ email: "a@b.co", useCase: "u".repeat(500) }).success).toBe(
      true,
    );
  });

  it("trims the message without changing its content", () => {
    const parsed = interestSchema.safeParse({ email: "a@b.co", useCase: "  expose a task API  " });

    expect(parsed.success).toBe(true);
    if (!parsed.success) return;

    expect(toSignupRow(parsed.data).use_case).toBe("expose a task API");
  });
});
