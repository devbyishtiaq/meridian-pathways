import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * ---------------------------------------------------------------------------
 * The graticule
 * ---------------------------------------------------------------------------
 * Every section hangs off a single hairline that runs the full height of the
 * page, ticked where each section begins — a meridian, ruled the way degrees
 * are ruled on a chart. The vertical padding lives on `.rail-track` rather
 * than on the <section>, so consecutive rails meet edge to edge and read as
 * one continuous line rather than a stack of separate rules.
 *
 * Below `lg` the gutter would eat the measure, so the rail collapses and the
 * eyebrow returns to sitting above the title. The layout degrades to a plain
 * single column; nothing is lost but the ornament.
 */

const RAIL_PAD = "py-16 sm:py-20 lg:py-24";

function Rail({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("rail-track", RAIL_PAD, className)}>
      <span className="rail-line" aria-hidden />
      {children}
    </div>
  );
}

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
        "scroll-mt-24",
        tone === "muted" && "border-y border-border bg-muted/60",
        tone === "ink" && "on-ink bg-[var(--ink)] text-[var(--ink-foreground)]",
        className,
      )}
    >
      <div className="container-page">
        <Rail>{children}</Rail>
      </div>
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
        "relative space-y-4",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {/* The tick: this is where the section starts on the meridian. */}
      {align === "start" ? <span className="rail-tick" aria-hidden /> : null}
      {eyebrow ? (
        <p className={cn("eyebrow", onInk && "text-[var(--ink-muted)]")}>{eyebrow}</p>
      ) : null}
      <h2
        className={cn(
          "text-balance text-[1.875rem] sm:text-[2.375rem] lg:text-[2.625rem]",
          onInk ? "text-[var(--ink-foreground)]" : "text-foreground",
        )}
      >
        {title}
      </h2>
      {lead ? (
        <p
          className={cn(
            // Measure held to ~62ch — the most common readability failure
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
    <div className="border-b border-border">
      <div className="container-page">
        <div className="rail-track py-14 sm:py-16 lg:py-20">
          <span className="rail-line" aria-hidden />
          <div className="relative max-w-3xl space-y-5">
            <span className="rail-tick" aria-hidden />
            {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
            <h1 className="text-balance text-[2.25rem] sm:text-[3rem] lg:text-[3.5rem]">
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
    </div>
  );
}

/**
 * Marks content the client must verify before publishing. Renders visibly
 * so an unverified figure can never quietly ship as fact. Amber is reserved
 * for exactly this — it is never used as a brand colour anywhere on the site.
 */
export function Unverified({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-[3px] border border-dashed border-amber-600/50 bg-amber-500/10 px-1.5 py-0.5 text-[0.9em] font-medium text-amber-800 dark:text-amber-300">
      {children}
    </span>
  );
}
