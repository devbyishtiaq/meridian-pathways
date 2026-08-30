import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Section rhythm: vertical space between sections is 3–4x the space within
 * them. `tone` alternates the background so the page doesn't read as one
 * undifferentiated scroll.
 */
export function Section({
  children,
  className,
  tone = "default",
  id,
}: {
  children: ReactNode;
  className?: string;
  tone?: "default" | "muted" | "ink";
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-24 py-16 sm:py-20 lg:py-24",
        tone === "muted" && "border-y border-border bg-muted/40",
        tone === "ink" && "bg-[var(--ink)] text-[var(--ink-foreground)]",
        className,
      )}
    >
      <div className="container-page">{children}</div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  lead,
  align = "start",
  onInk = false,
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "start" | "center";
  onInk?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "space-y-4",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p className={cn("eyebrow", onInk && "text-[var(--ink-muted)]")}>{eyebrow}</p>
      ) : null}
      <h2
        className={cn(
          "text-balance font-display text-[2rem] leading-[1.1] sm:text-[2.5rem] lg:text-[2.75rem]",
          onInk ? "text-[var(--ink-foreground)]" : "text-foreground",
        )}
      >
        {title}
      </h2>
      {lead ? (
        <p
          className={cn(
            // Measure held to ~68ch — the most common readability failure
            "max-w-[62ch] text-[17px] leading-[1.65]",
            align === "center" && "mx-auto",
            onInk ? "text-[var(--ink-muted)]" : "text-muted-foreground",
          )}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}

/** Page-level hero for interior pages. Home has its own, larger treatment. */
export function PageHero({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="border-b border-border bg-muted/30">
      <div className="container-page py-14 sm:py-18 lg:py-22">
        <div className="max-w-3xl space-y-5">
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h1 className="text-balance font-display text-[2.5rem] leading-[1.05] sm:text-[3.25rem] lg:text-[3.75rem]">
            {title}
          </h1>
          {lead ? (
            <p className="max-w-[60ch] text-[17px] leading-[1.65] text-muted-foreground sm:text-lg">
              {lead}
            </p>
          ) : null}
          {children ? <div className="pt-3">{children}</div> : null}
        </div>
      </div>
    </div>
  );
}

/**
 * Marks content the client must verify before publishing. Renders visibly
 * so an unverified figure can never quietly ship as fact.
 */
export function Unverified({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-[4px] border border-dashed border-amber-600/50 bg-amber-500/10 px-1.5 py-0.5 text-[0.9em] font-medium text-amber-800 dark:text-amber-300">
      {children}
    </span>
  );
}
