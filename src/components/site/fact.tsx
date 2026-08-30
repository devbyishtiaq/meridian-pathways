import type { Fact } from "@/content/program";
import { cn } from "@/lib/utils";

/**
 * Renders a content fact. Unverified values get a visible marker so an
 * unconfirmed figure can never quietly publish as though it were confirmed.
 * Set `verified: true` in src/content/program.ts and the marker disappears.
 */
export function FactText({ fact, className }: { fact: Fact; className?: string }) {
  if (fact.verified) return <span className={className}>{fact.value}</span>;

  return (
    <span
      className={cn(
        "rounded-[4px] border border-dashed border-amber-600/45 bg-amber-500/[0.08] px-1 py-0.5 text-amber-900 dark:border-amber-500/40 dark:text-amber-200",
        className,
      )}
      title={fact.note ?? "Unverified — confirm before publishing"}
    >
      {fact.value}
      <span className="sr-only"> (unverified content — pending confirmation)</span>
    </span>
  );
}
