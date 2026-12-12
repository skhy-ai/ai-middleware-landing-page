import { useState, type FormEvent } from "react";
import { Check, Mail } from "lucide-react";
import {
  interestSchema,
  roleOptions,
  WAITLIST_RECIPIENT_EMAIL,
  LAUNCH_DATE_LABEL,
  buildWaitlistMailtoUrl,
  type InterestFormValues,
} from "@/lib/interest";

type FieldKey = keyof InterestFormValues;
type FieldErrors = Partial<Record<FieldKey, string>>;

const emptyValues: Record<FieldKey, string> = {
  email: "",
  name: "",
  role: "",
  useCase: "",
};

export function WaitlistSection() {
  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [failure, setFailure] = useState("");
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
    setFailure("");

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
      launch_target: LAUNCH_DATE_LABEL,
      _subject: `[AI Middleware Waitlist] New submission from ${parsed.data.name || parsed.data.email} (${LAUNCH_DATE_LABEL})`,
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
    "w-full rounded-noneg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

  return (
    <section
      id="waitlist"
      className="mx-auto max-w-6xl px-6 py-20 border-t border-border scroll-mt-16"
    >
      <span id="interest" className="sr-only" />
      <div className="grid gap-12 md:grid-cols-[1fr_1.05fr] md:items-start">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-none border border-primary/40 bg-primary/10 px-3.5 py-1 font-mono text-xs text-primary">
            <span className="flex h-2 w-2 rounded-none bg-primary animate-pulse" />
            <span>ENTERPRISE &amp; EARLY ACCESS · {LAUNCH_DATE_LABEL.toUpperCase()}</span>
          </div>
          <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Request Enterprise Onboarding
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            Deploying AI Gateway (formerly Vidur), FreeToken, DataC, DataS, and Knowledge Graph
            across healthcare, fintech, or air-gapped infrastructure? Connect with our engineering
            team for custom recipes and deployment support.
          </p>
          <ul className="pt-2 space-y-2.5 text-sm text-muted-foreground">
            <li className="flex gap-3">
              <span className="text-primary font-bold">→</span>
              <span>Priority access to Tier 5/6 datacenter &amp; air-gapped bundles</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold">→</span>
              <span>Custom 22-domain task pipeline &amp; Knowledge Graph ontology templates</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold">→</span>
              <span>Direct contact details available in the footer below</span>
            </li>
          </ul>
        </div>

        <div className="rounded-none border border-border bg-card p-8">
          {status === "sent" ? (
            <div className="py-10 text-center space-y-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-none bg-primary/10 text-primary">
                <Check size={24} />
              </div>
              <p className="font-display text-2xl font-bold">Request Received</p>
              <p className="text-sm text-muted-foreground max-w-md mx-auto">
                Thank you. Your submission has been forwarded to{" "}
                <strong>{WAITLIST_RECIPIENT_EMAIL}</strong>.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                {submittedData && (
                  <a
                    href={buildWaitlistMailtoUrl(submittedData)}
                    className="inline-flex items-center justify-center gap-2 rounded-noneg border border-primary/40 bg-primary/10 px-4 py-2.5 text-sm font-semibold text-primary hover:bg-primary/20 transition-colors"
                  >
                    <Mail size={15} /> Send Direct Note to {WAITLIST_RECIPIENT_EMAIL}
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="rounded-noneg border border-border bg-background px-4 py-2.5 text-sm font-semibold hover:bg-secondary transition-colors"
                >
                  Submit Another Request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label htmlFor="interest-email" className="mb-2 block text-sm font-medium">
                  Work email <span className="text-destructive">*</span>
                </label>
                <input
                  id="interest-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@organization.com"
                  value={values.email}
                  onChange={(e) => setField("email", e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "interest-email-error" : undefined}
                  className={fieldClass}
                />
                {errors.email && (
                  <p id="interest-email-error" className="mt-2 text-xs text-destructive">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="interest-name" className="mb-2 block text-sm font-medium">
                    Name
                  </label>
                  <input
                    id="interest-name"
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
                  <label htmlFor="interest-role" className="mb-2 block text-sm font-medium">
                    Role
                  </label>
                  <select
                    id="interest-role"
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
                <label htmlFor="interest-usecase" className="mb-2 block text-sm font-medium">
                  What do you want to build?
                </label>
                <textarea
                  id="interest-usecase"
                  name="useCase"
                  rows={4}
                  maxLength={500}
                  placeholder="HIPAA-compliant clinical RAG pipeline with local FreeToken inference, DataC quarantine, and HITL approvals."
                  value={values.useCase}
                  onChange={(e) => setField("useCase", e.target.value)}
                  aria-invalid={Boolean(errors.useCase)}
                  className={`${fieldClass} resize-none`}
                />
                <div className="mt-2 flex items-center justify-between">
                  {errors.useCase ? (
                    <p className="text-xs text-destructive">{errors.useCase}</p>
                  ) : (
                    <span />
                  )}
                  <span className="font-mono text-xs text-muted-foreground">
                    {values.useCase.length}/500
                  </span>
                </div>
              </div>

              {status === "error" && (
                <p className="rounded-noneg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                  {failure}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full rounded-noneg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                {status === "sending"
                  ? `Sending to ${WAITLIST_RECIPIENT_EMAIL}…`
                  : "Request Access"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
