import { useState, type FormEvent } from "react";
import { Check, Mail } from "lucide-react";

import {
  interestSchema,
  roleOptions,
  WAITLIST_RECIPIENT_EMAIL,
  type InterestFormValues,
} from "@/lib/interest";
import { CERTIFY_WAITLIST_SUBJECT_PREFIX, buildCertifyWaitlistMailtoUrl } from "@/data/pricing";

type FieldKey = keyof InterestFormValues;
type FieldErrors = Partial<Record<FieldKey, string>>;

const emptyValues: Record<FieldKey, string> = {
  email: "",
  name: "",
  role: "",
  useCase: "",
};

/**
 * Q1-beta waitlist for Aimiddleware Certify.
 * Reuses the shared interest schema/recipient with a Certify-specific
 * subject line so beta signups are separable from the launch waitlist.
 */
export function CertifyWaitlistForm() {
  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [submittedData, setSubmittedData] = useState<InterestFormValues | null>(null);

  const setField = (key: FieldKey, value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => {
      if (!e[key]) return e;
      const next = { ...e };
      delete next[key];
      return next;
    });
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const parsed = interestSchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = (issue.path[0] ?? "email") as FieldKey;
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setStatus("sending");

    const payload = {
      email: parsed.data.email,
      name: parsed.data.name || "N/A",
      role: parsed.data.role || "N/A",
      use_case: parsed.data.useCase || "N/A",
      program: "Aimiddleware Certify — Q1 Beta",
      launch_target: "Q1 Beta",
      _subject: `${CERTIFY_WAITLIST_SUBJECT_PREFIX} New submission from ${parsed.data.name || parsed.data.email}`,
    };

    try {
      await fetch(`https://formsubmit.co/ajax/${WAITLIST_RECIPIENT_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
    } catch (err) {
      console.warn("Direct email dispatch warning:", err);
    }

    setSubmittedData(parsed.data);
    setStatus("sent");
    setValues(emptyValues);
  }

  const fieldClass =
    "w-full rounded-none border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

  if (status === "sent") {
    return (
      <div className="py-8 text-center space-y-4">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-none bg-primary/10 text-primary">
          <Check size={24} />
        </div>
        <p className="font-display text-2xl font-bold">You&apos;re on the Certify waitlist</p>
        <p className="text-sm text-muted-foreground max-w-md mx-auto">
          Thank you. Your submission has been forwarded to{" "}
          <strong>{WAITLIST_RECIPIENT_EMAIL}</strong>. We&apos;ll contact the Q1 beta cohort in
          order.
        </p>
        <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
          {submittedData && (
            <a
              href={buildCertifyWaitlistMailtoUrl(submittedData)}
              className="inline-flex items-center justify-center gap-2 rounded-none border border-primary/40 bg-primary/10 px-4 py-2.5 text-sm font-semibold text-primary hover:bg-primary/20 transition-colors"
            >
              <Mail size={15} /> Send Direct Note to {WAITLIST_RECIPIENT_EMAIL}
            </a>
          )}
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="rounded-none border border-border bg-background px-4 py-2.5 text-sm font-semibold hover:bg-secondary transition-colors"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <label htmlFor="certify-email" className="mb-2 block text-sm font-medium">
          Work email <span className="text-destructive">*</span>
        </label>
        <input
          id="certify-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@organization.com"
          value={values.email}
          onChange={(e) => setField("email", e.target.value)}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "certify-email-error" : undefined}
          className={fieldClass}
        />
        {errors.email && (
          <p id="certify-email-error" className="mt-2 text-xs text-destructive">
            {errors.email}
          </p>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="certify-name" className="mb-2 block text-sm font-medium">
            Name
          </label>
          <input
            id="certify-name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={100}
            placeholder="Ada Lovelace"
            value={values.name}
            onChange={(e) => setField("name", e.target.value)}
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="certify-role" className="mb-2 block text-sm font-medium">
            Role
          </label>
          <select
            id="certify-role"
            name="role"
            value={values.role}
            onChange={(e) => setField("role", e.target.value)}
            className={fieldClass}
          >
            <option value="">Select one…</option>
            {roleOptions.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="certify-usecase" className="mb-2 block text-sm font-medium">
          Hardware / gateway you want certified
        </label>
        <textarea
          id="certify-usecase"
          name="useCase"
          rows={3}
          maxLength={500}
          placeholder="NVIDIA Jetson Orin node + Vidur gateway, air-gapped..."
          value={values.useCase}
          onChange={(e) => setField("useCase", e.target.value)}
          className={`${fieldClass} resize-none`}
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-none bg-primary px-6 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {status === "sending" ? "Joining the waitlist…" : "Join the Certify Waitlist"}
      </button>
    </form>
  );
}
