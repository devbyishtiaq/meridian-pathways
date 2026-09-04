import { site } from "@/lib/site";

/**
 * ---------------------------------------------------------------------------
 * The meridian
 * ---------------------------------------------------------------------------
 * The company is named after a line of longitude, and its whole job is moving
 * a student along one. So the hero states the actual span rather than a
 * decorative statistic: Lahore sits at 74.35°E, Zhangjiakou at 114.89°E, and
 * the 40.5 degrees between them is the thing being crossed.
 *
 * Drawn as a chart scale — hairline baseline, minor ticks every five degrees,
 * a hollow origin mark and a filled destination — because that is how a
 * longitude span is actually drawn, and because it is true rather than
 * illustrative.
 */

const ORIGIN = { label: "Lahore", country: "Pakistan", lon: 74.35 };
const DESTINATION = {
  label: site.university.city,
  country: site.university.country,
  lon: 114.89,
};

const SPAN = DESTINATION.lon - ORIGIN.lon;
const at = (lon: number) => ((lon - ORIGIN.lon) / SPAN) * 100;

/** Minor ticks on the whole five-degree marks that fall inside the span. */
const TICKS = [80, 85, 90, 95, 100, 105, 110];

function degrees(lon: number) {
  return `${lon.toFixed(1)}°E`;
}

export function MeridianScale({ delay = 0 }: { delay?: number }) {
  return (
    <figure className="m-0">
      <div className="flex items-end justify-between gap-4">
        <Endpoint place={ORIGIN} />
        <Endpoint place={DESTINATION} align="end" />
      </div>

      <div className="relative mt-3 h-6" aria-hidden>
        {/* Baseline — the full graticule, drawn faint */}
        <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-border" />

        {/* The span itself, drawn west to east on load */}
        <span
          className="meridian-draw absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-primary"
          style={{ "--rise-delay": `${delay}ms` } as React.CSSProperties}
        />

        {TICKS.map((lon, i) => (
          <span
            key={lon}
            className="meridian-mark absolute top-1/2 h-2 w-px -translate-y-1/2 bg-rail-strong"
            style={
              {
                left: `${at(lon)}%`,
                "--rise-delay": `${delay + 260 + i * 60}ms`,
              } as React.CSSProperties
            }
          />
        ))}

        {/* Origin: hollow. Destination: filled. */}
        <span
          className="meridian-mark absolute top-1/2 size-[9px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary bg-background"
          style={{ left: "0%", "--rise-delay": `${delay}ms` } as React.CSSProperties}
        />
        <span
          className="meridian-mark absolute top-1/2 size-[9px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary"
          style={
            { left: "100%", "--rise-delay": `${delay + 820}ms` } as React.CSSProperties
          }
        />
      </div>

      <figcaption className="mono-label mt-3 text-muted-foreground">
        <span data-numeric>{SPAN.toFixed(1)}°</span> of longitude between where you
        are and where you would study.
      </figcaption>
    </figure>
  );
}

function Endpoint({
  place,
  align = "start",
}: {
  place: typeof ORIGIN;
  align?: "start" | "end";
}) {
  return (
    <div className={align === "end" ? "text-right" : undefined}>
      <p className="mono-label text-muted-foreground" data-numeric>
        {degrees(place.lon)}
      </p>
      <p className="mt-1 text-sm font-semibold tracking-tight">{place.label}</p>
      <p className="text-[13px] text-muted-foreground">{place.country}</p>
    </div>
  );
}
