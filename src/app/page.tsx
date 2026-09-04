import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section, SectionHeader } from "@/components/site/section";
import { CtaBand } from "@/components/site/cta-band";
import { FactText } from "@/components/site/fact";
import { MeridianScale } from "@/components/site/meridian-scale";
import { admissionSteps, hbnu } from "@/content/program";
import { primaryCta, site } from "@/lib/site";

/**
 * `side` is not decoration: the section's claim is that support exists on both
 * ends of the journey, so each point says which end it belongs to and the
 * reader can check the claim against the list.
 */
const trustPoints = [
  {
    side: "Pakistan",
    title: "Pakistan-based student guidance",
    detail: "Counselling in your timezone, in the language you're comfortable in.",
  },
  {
    side: "Pakistan",
    title: "MBBS admission assistance",
    detail: "Document preparation and application handling, start to finish.",
  },
  {
    side: "Pakistan",
    title: "Scholarship guidance",
    detail: "How university scholarship consideration actually works — no promises.",
  },
  {
    side: "Pakistan",
    title: "Visa guidance",
    detail: "Support through student visa paperwork and requirements.",
  },
  {
    side: "China",
    title: "China-side support",
    detail: "A team on the ground in China, not just an office in Pakistan.",
  },
  {
    side: "China",
    title: "Arrival & registration support",
    detail: "Airport pickup, accommodation and campus registration on arrival.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ---------------- Hero ------------------------------------------------
          The thesis is the span itself: where this starts, where it ends, and
          the promise of an honest answer before anyone commits money. No
          decorative gradient — the meridian is the only graphic here. */}
      <section className="border-b border-border">
        <div className="container-page">
          <div className="rail-track py-14 sm:py-20 lg:py-24">
            <span className="rail-line" aria-hidden />
            <div className="relative">
              <span className="rail-tick" aria-hidden />

              <p className="eyebrow rise">
                Pakistan → {site.university.country} · MBBS Admissions
              </p>

              <h1
                className="rise mt-6 max-w-[22ch] text-balance text-[2.375rem] sm:text-[3.25rem] lg:text-[3.75rem]"
                style={{ "--rise-delay": "80ms" } as React.CSSProperties}
              >
                Study MBBS in China.
                {/* Weight, not just colour, carries the drop to the second line —
                    two lines at the same weight read as one flat block. */}
                <span className="block font-normal text-muted-foreground">
                  Assessed honestly, before you commit anything.
                </span>
              </h1>

              <p
                className="rise mt-7 max-w-[58ch] text-lg leading-[1.6] text-muted-foreground"
                style={{ "--rise-delay": "160ms" } as React.CSSProperties}
              >
                We review your results against {site.university.name}&rsquo;s published
                criteria and tell you what is actually open to you — including when
                the answer is that this is not the right path for you.
              </p>

              <div
                className="rise mt-10 flex flex-col gap-3 sm:flex-row"
                style={{ "--rise-delay": "240ms" } as React.CSSProperties}
              >
                <Button
                  render={<Link href={primaryCta.href} />}
                  variant="cta"
                  size="xl"
                  className="w-full sm:w-auto"
                >
                  {primaryCta.label}
                  <ArrowRight data-arrow="right" aria-hidden />
                </Button>
                <Button
                  render={<Link href="/hebei-north-university" />}
                  variant="outline"
                  size="xl"
                  className="w-full sm:w-auto"
                >
                  Explore HBNU MBBS
                </Button>
              </div>

              <p
                className="rise mt-5 text-sm text-muted-foreground"
                style={{ "--rise-delay": "300ms" } as React.CSSProperties}
              >
                Free, and no obligation either way.
              </p>

              <div
                className="rise mt-16 sm:mt-20"
                style={{ "--rise-delay": "360ms" } as React.CSSProperties}
              >
                <MeridianScale delay={520} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Trust ---------------------------------------------- */}
      <Section>
        <SectionHeader
          eyebrow="Why Meridian Pathways"
          title="Support on both sides of the journey"
          lead="Most consultancies stop once the application is submitted. Ours continues through visa, arrival, registration and the months after you land."
        />
        <ul className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {trustPoints.map((point) => (
            <li key={point.title} className="border-t border-border pt-4">
              <span className="mono-label uppercase text-primary">{point.side}</span>
              <h3 className="mt-3 font-semibold tracking-tight">{point.title}</h3>
              <p className="mt-2 text-sm leading-[1.65] text-muted-foreground">
                {point.detail}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      {/* ---------------- Featured opportunity — asymmetric, not a card grid -- */}
      <Section tone="muted">
        <div className="grid items-start gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div className="relative space-y-6">
            <span className="rail-tick" aria-hidden />
            <p className="eyebrow">Featured opportunity</p>
            <h2 className="text-balance text-[1.875rem] sm:text-[2.375rem]">
              MBBS at {site.university.name}
            </h2>
            <div className="max-w-[62ch] space-y-4 text-[17px] leading-[1.65] text-muted-foreground">
              <p>
                <FactText fact={hbnu.overview} />
              </p>
              <p>{hbnu.location}</p>
            </div>
            <div className="pt-2">
              <Button render={<Link href="/hebei-north-university" />} size="cta">
                View program
                <ArrowRight data-arrow="right" aria-hidden />
              </Button>
            </div>
          </div>

          <dl className="divide-y divide-border border-y border-border bg-card">
            <FeatureRow label="Programme">MBBS</FeatureRow>
            <FeatureRow label="Duration">
              <FactText fact={hbnu.duration} />
            </FeatureRow>
            <FeatureRow label="Medium">
              <FactText fact={hbnu.medium} />
            </FeatureRow>
            <FeatureRow label="Location">
              {site.university.city}, {site.university.province}
            </FeatureRow>
            <FeatureRow label="Intake">
              <FactText fact={hbnu.intake} />
            </FeatureRow>
          </dl>
        </div>
      </Section>

      {/* ---------------- How it works ----------------------------------------
          Numbered because it genuinely is a sequence — the order carries
          information the reader needs, and the point of the section is that
          you always know which of the six you are in. */}
      <Section>
        <SectionHeader
          eyebrow="How it works"
          title="Six stages, and you always know which one you're in"
          lead="No vague waiting. Each stage has a clear input from you and a clear output from us."
        />

        <ol className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {admissionSteps.map((step) => (
            <li key={step.number} className="border-t border-border pt-5">
              <span
                className="mono-label block text-[13px] text-primary"
                data-numeric
              >
                {step.number}
              </span>
              <h3 className="mt-3 font-semibold tracking-tight">{step.title}</h3>
              <p className="mt-2 text-sm leading-[1.65] text-muted-foreground">
                {step.summary}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-12">
          <Button
            render={<Link href="/admission-process" />}
            variant="link"
            size="cta"
            className="px-0"
          >
            See the full admission process
            <ArrowRight data-arrow="right" aria-hidden />
          </Button>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}

function FeatureRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-baseline sm:gap-6">
      <dt className="mono-label w-24 shrink-0 uppercase text-muted-foreground">
        {label}
      </dt>
      <dd className="text-sm leading-[1.55]">{children}</dd>
    </div>
  );
}
