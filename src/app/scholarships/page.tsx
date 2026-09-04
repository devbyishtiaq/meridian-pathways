import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowDown, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero, Section, SectionHeader } from "@/components/site/section";
import { CtaBand } from "@/components/site/cta-band";
import { FactText } from "@/components/site/fact";
import { hbnu, scholarshipStages } from "@/content/program";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Scholarship Opportunities",
  description:
    "How scholarship consideration works at Hebei North University — the criteria, the evaluation process, and what is and isn't guaranteed.",
};

export default function ScholarshipsPage() {
  return (
    <>
      <PageHero
        eyebrow="Scholarships"
        title={`Scholarship opportunities at ${site.university.short}`}
        lead="Scholarships are awarded by the university, based on your performance during your studies. Here's how consideration actually works."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <div className="space-y-6">
            <SectionHeader
              eyebrow="What's available"
              title="Earned during your studies, not promised beforehand"
            />
            <div className="max-w-[62ch] space-y-4 text-[17px] leading-[1.65] text-muted-foreground">
              <p>
                <FactText fact={hbnu.scholarship} />
              </p>
              <p>
                Scholarship consideration is based on how you perform once you are
                enrolled. It is not something that can be arranged in advance, and it
                is not something any consultancy can grant.
              </p>
            </div>
          </div>

          {/* The honesty callout — this is the differentiator against agent-style promises */}
          <aside className="h-fit rounded-lg border border-border bg-muted/50 p-6 lg:p-7">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 size-[18px] shrink-0 text-primary" aria-hidden />
              <div className="space-y-2.5">
                <h2 className="font-semibold tracking-tight">
                  What we will not tell you
                </h2>
                <p className="text-[15px] leading-[1.65] text-muted-foreground">
                  We will never guarantee you a scholarship. Scholarship decisions rest
                  entirely with the university and depend on your own academic
                  performance and the criteria in force at the time.
                </p>
                <p className="text-[15px] leading-[1.65] text-muted-foreground">
                  If anyone guarantees you a scholarship before you have even applied,
                  treat that as a warning sign.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeader
          eyebrow="The process"
          title="How scholarship consideration works"
          lead="Five stages, in order. Each one has to hold before the next becomes relevant."
          align="center"
          className="max-w-2xl"
        />

        <ol className="mx-auto mt-12 max-w-2xl">
          {scholarshipStages.map((stage, i) => (
            <li key={stage.title}>
              <div className="rounded-lg border border-border bg-background p-6">
                <div className="flex items-baseline gap-3">
                  <span
                    className="font-mono text-[1.125rem] leading-none text-primary"
                    data-numeric
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-semibold tracking-tight">{stage.title}</h3>
                </div>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-muted-foreground">
                  {stage.detail}
                </p>
              </div>
              {i < scholarshipStages.length - 1 ? (
                <div className="flex justify-center py-2.5" aria-hidden>
                  <ArrowDown className="size-4 text-muted-foreground/60" />
                </div>
              ) : null}
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl space-y-6 text-center">
          <h2 className="font-display text-[2rem] leading-[1.1] sm:text-[2.375rem]">
            Want to know about your admission options?
          </h2>
          <p className="mx-auto max-w-[58ch] text-[17px] leading-[1.65] text-muted-foreground">
            Start with the assessment. We&rsquo;ll review your results and explain what
            is realistically open to you — including scholarship eligibility once
            you&rsquo;re enrolled.
          </p>
          <div className="pt-2">
            <Button render={<Link href="/free-assessment" />} variant="cta" size="xl">
            Free Assessment
                <ArrowRight data-arrow="right" aria-hidden />
          </Button>
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
