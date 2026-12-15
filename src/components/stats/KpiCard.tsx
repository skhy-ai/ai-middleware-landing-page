import type { LucideIcon } from "lucide-react";

/** Compact WordPress-stats style metric tile. */
export function KpiCard({
  label,
  value,
  hint,
  icon: Icon,
  emphasise = false,
}: {
  label: string;
  value: string;
  hint?: string;
  icon: LucideIcon;
  emphasise?: boolean;
}) {
  return (
    <div
      className={`rounded-none border px-4 py-3 ${
        emphasise ? "border-primary/30 bg-accent" : "border-border bg-card"
      }`}
    >
      <p className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
        <Icon className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
        {label}
      </p>
      <p className="mt-1 font-display text-2xl font-bold tabular-nums text-foreground">{value}</p>
      {hint ? (
        <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  );
}
