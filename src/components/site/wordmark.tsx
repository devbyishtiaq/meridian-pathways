import { cn } from "@/lib/utils";

/**
 * Text wordmark with a small meridian-line mark. Deliberately typographic
 * rather than an icon-in-a-rounded-square, which is the generated-logo tell.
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
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[19px] leading-none tracking-[-0.01em]",
            onInk ? "text-[var(--ink-foreground)]" : "text-foreground",
          )}
        >
          Meridian Pathways
        </span>
      </span>
    </span>
  );
}
