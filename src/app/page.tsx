import Link from "next/link";
import {
  ArrowRight,
  GraduationCap,
  Plane,
  Wallet,
  FileCheck,
  MapPin,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section, SectionHeader } from "@/components/site/section";
import { CtaBand } from "@/components/site/cta-band";
import { FactText } from "@/components/site/fact";
import { admissionSteps, hbnu } from "@/content/program";
import { primaryCta, site } from "@/lib/site";

const trustPoints = [
  {
    icon: Users,
    title: "Pakistan-based student guidance",
    detail: "Counselling in your timezone, in the language you're comfortable in.",
  },
  {
    icon: MapPin,
    title: "China-side support",
    detail: "A team on the ground in China, not just an office in Pakistan.",
  },
  {
    icon: GraduationCap,
    title: "MBBS admission assistance",
    detail: "Document preparation and application handling, start to finish.",
  },
  {
    icon: Wallet,
    title: "Scholarship guidance",
    detail: "How university scholarship consideration actually works — no promises.",
  },
  {
    icon: FileCheck,
    title: "Visa guidance",
    detail: "Support through student visa paperwork and requirements.",
  },
  {
    icon: Plane,
    title: "Arrival & registration support",
    detail: "Airport pickup, accommodation and campus registration on arrival.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ---------------- Hero — typography carries it, not decoration ------- */}
      <section className="relative overflow-hidden border-b border-border">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,color-mix(in_oklch,var(--primary),transparent_92%),transparent_60%)]"
        />
        <div className="container-page relative py-20 sm:py-24 lg:py-32">
          <div className="max-w-4xl">
            <p className="eyebrow">
              Pakistan → {site.university.country} · MBBS Admissions
            </p>
            <h1 className="mt-6 text-balance font-display text-[2.75rem] leading-[1.02] sm:text-[4rem] lg:text-[4.75rem]">
              Study MBBS in China.
              <span className="block text-muted-foreground">
                Your path to global opportunities.
              </span>
            </h1>
            <p className="mt-7 max-w-[58ch] text-lg leading-[1.6] text-muted-foreground">
              Explore MBBS opportunities at {site.university.name} with guidance from
              application through to arrival in {site.university.country} — assessed
              honestly, before you commit anything.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button render={<Link href={primaryCta.href} />} variant="cta" size="xl" className="w-full sm:w-auto">
            {primaryCta.label}
                  <ArrowRight aria-hidden />
          </Button>
              <Button render={<Link href="/hebei-north-university" />} variant="outline" size="xl" className="w-full sm:w-auto">
            Explore HBNU MBBS
          </Button>
            </div>

            <p className="mt-5 text-sm text-muted-foreground">
              Free, no obligation — and we&rsquo;ll tell you if it isn&rsquo;t the right
              fit for you.
            </p>
          </div>
        </div>
      </section>

      {/* ---------------- Trust ---------------------------------------------- */}
      <Section tone="muted">
        <SectionHeader
          eyebrow="Why Meridian Pathways"
          title="Support on both sides of the journey"
          lead="Most consultancies stop once the application is submitted. Ours continues through visa, arrival, registration and the months after you land."
        />
        <ul className="mt-12 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {trustPoints.map((point) => (
            <li key={point.title} className="flex gap-4">
              <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-md border border-border bg-background text-primary">
                <point.icon className="size-[18px]" aria-hidden />
              </span>
              <div className="space-y-1.5">
                <h3 className="font-semibold tracking-tight">{point.title}</h3>
                <p className="text-sm leading-[1.6] text-muted-foreground">
                  {point.detail}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* ---------------- Featured opportunity — asymmetric, not a card grid -- */}
      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div className="space-y-6">
            <p className="eyebrow">Featured opportunity</p>
            <h2 className="text-balance font-display text-[2.25rem] leading-[1.08] sm:text-[2.75rem]">
              MBBS at {site.university.name}
            </h2>
            <div className="max-w-[62ch] space-y-4 text-[17px] leading-[1.65] text-muted-foreground">
              <p>
                <FactText fact={hbnu.overview} />
              </p>
              <p>
                Located in {hbnu.location}
              </p>
            </div>
            <div className="pt-2">
              <Button render={<Link href="/hebei-north-university" />} size="cta">
            View program
                  <ArrowRight aria-hidden />
          </Button>
            </div>
          </div>

          <dl className="divide-y divide-border rounded-lg border border-border bg-card">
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

      {/* ---------------- How it works --------------------------------------- */}
      <Section tone="muted">
        <SectionHeader
          eyebrow="How it works"
          title="Six stages, and you always know which one you're in"
          lead="No vague waiting. Each stage has a clear input from you and a clear output from us."
        />

        <ol className="mt-12 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {admissionSteps.map((step) => (
            <li key={step.number} className="bg-background p-6 lg:p-7">
              <div className="flex items-baseline gap-3">
                <span
                  className="font-display text-[1.75rem] leading-none text-primary"
                  data-numeric
                >
                  {step.number}
                </span>
                <h3 className="font-semibold tracking-tight">{step.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-[1.6] text-muted-foreground">
                {step.summary}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-8">
          <Button render={<Link href="/admission-process" />} variant="link" size="cta" className="px-0">
            See the full admission process
              <ArrowRight aria-hidden />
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
      <dt className="w-28 shrink-0 text-[13px] font-medium text-muted-foreground">
        {label}
      </dt>
      <dd className="text-sm leading-[1.55]">{children}</dd>
    </div>
  );
}
