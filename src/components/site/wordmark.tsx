import { cn } from "@/lib/utils";

/**
 * Text wordmark with a small meridian mark — a globe ruled with one line of
 * longitude, which is what the name means. Deliberately typographic rather
 * than an icon-in-a-rounded-square, which is the generated-logo tell.
 */
export function Wordmark({
  className,
  onInk = false,
}: {
  className?: string;
  onInk?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-baseline gap-2", className)}>
      <svg
        viewBox="0 0 20 20"
        className={cn(
          "size-[18px] shrink-0 translate-y-[2px]",
          onInk ? "text-[var(--ink-foreground)]" : "text-primary",
        )}
        fill="none"
        aria-hidden
      >
        <circle cx="10" cy="10" r="8.25" stroke="currentColor" strokeWidth="1.4" />
        <path d="M10 1.75v16.5" stroke="currentColor" strokeWidth="1.4" />
        <ellipse cx="10" cy="10" rx="4" ry="8.25" stroke="currentColor" strokeWidth="1.4" />
      </svg>
      <span
        className={cn(
          "font-display text-[17px] leading-none [font-stretch:108%] font-semibold tracking-[-0.005em]",
          onInk ? "text-[var(--ink-foreground)]" : "text-foreground",
        )}
      >
        Meridian Pathways
      </span>
    </span>
  );
}
