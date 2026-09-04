import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero, Section, SectionHeader } from "@/components/site/section";
import { CtaBand } from "@/components/site/cta-band";
import { FactText } from "@/components/site/fact";
import { admissionSteps, hbnu, supportPhases } from "@/content/program";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "MBBS at Hebei North University",
  description:
    "MBBS at Hebei North University in Zhangjiakou, China — overview, eligibility, fees, scholarships, admission timeline and student support.",
};

export default function HbnuPage() {
  return (
    <>
      <PageHero
        eyebrow="University programme"
        title={`MBBS at ${site.university.name}`}
        lead={`An English-medium MBBS programme in ${site.university.city}, ${site.university.province} — with admission, visa and arrival support from our team.`}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button render={<Link href="/free-assessment" />} variant="cta" size="cta">
            Check my eligibility
              <ArrowRight data-arrow="right" aria-hidden />
          </Button>
          <Button render={<a href={site.university.officialUrl} target="_blank" rel="noopener noreferrer" />} variant="outline" size="cta">
            Official university site
              <ExternalLink data-arrow="up-right" aria-hidden />
          </Button>
        </div>
      </PageHero>

      <Section id="overview">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div className="space-y-10">
            <div className="space-y-5">
              <p className="eyebrow">University overview</p>
              <h2 className="font-display text-[2rem] leading-[1.1] sm:text-[2.375rem]">
                About the university
              </h2>
              <p className="max-w-[62ch] text-[17px] leading-[1.65] text-muted-foreground">
                <FactText fact={hbnu.overview} />
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold tracking-tight">The MBBS programme</h3>
              <p className="max-w-[62ch] text-[15px] leading-[1.65] text-muted-foreground">
                The programme runs for <FactText fact={hbnu.duration} />, delivered
                with <FactText fact={hbnu.medium} />. Confirm the current curriculum
                structure and clinical rotation arrangements directly with the
                university before making a decision.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="flex items-center gap-2 font-semibold tracking-tight">
                <MapPin className="size-4 text-primary" aria-hidden />
                Location — {site.university.city}, {site.university.country}
              </h3>
              <p className="max-w-[62ch] text-[15px] leading-[1.65] text-muted-foreground">
                {hbnu.location} Zhangjiakou is a smaller city than Beijing or Shanghai,
                which many students find easier and cheaper to live in, though it means
                colder winters and a quieter environment.
              </p>
            </div>
          </div>

          <dl className="h-fit divide-y divide-border rounded-lg border border-border bg-card lg:sticky lg:top-28">
            <Row label="Programme">MBBS</Row>
            <Row label="Duration">
              <FactText fact={hbnu.duration} />
            </Row>
            <Row label="Medium">
              <FactText fact={hbnu.medium} />
            </Row>
            <Row label="City">{site.university.city}</Row>
            <Row label="Province">{site.university.province}</Row>
            <Row label="Intake">
              <FactText fact={hbnu.intake} />
            </Row>
          </dl>
        </div>
      </Section>

      <Section tone="muted" id="eligibility">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-5">
            <p className="eyebrow">Eligibility</p>
            <h2 className="font-display text-[2rem] leading-[1.1] sm:text-[2.375rem]">
              Who can apply
            </h2>
            <p className="max-w-[56ch] text-[17px] leading-[1.65] text-muted-foreground">
              Criteria are set by the university and by Pakistani regulatory
              authorities, and they change between intakes. We confirm the current
              requirements for your cycle during assessment.
            </p>
            <ul className="space-y-3 pt-2">
              {hbnu.eligibility.map((item) => (
                <li key={item.value} className="flex gap-3 text-[15px] leading-[1.6]">
                  <span
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                    aria-hidden
                  />
                  <FactText fact={item} />
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-5">
            <div className="rounded-lg border border-border bg-background p-6 lg:p-7">
              <h3 className="font-semibold tracking-tight">Fees</h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-muted-foreground">
                <FactText fact={hbnu.fees} />
              </p>
            </div>
            <div className="rounded-lg border border-border bg-background p-6 lg:p-7">
              <h3 className="font-semibold tracking-tight">Scholarship opportunities</h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-muted-foreground">
                <FactText fact={hbnu.scholarship} />
              </p>
              <Button render={<Link href="/scholarships" />} variant="link" className="mt-3 px-0">
            How it works
                  <ArrowRight data-arrow="right" aria-hidden />
          </Button>
            </div>
          </div>
        </div>
      </Section>

      <Section id="timeline">
        <SectionHeader
          eyebrow="Admission timeline"
          title="From enquiry to campus"
          lead="Six stages. Timelines depend on the intake cycle and how quickly documents come together — we give you dates for your specific cycle during counselling."
        />
        {/* Hairline-ruled stages rather than a second vertical line — the page
            already has one running down the left margin, and two competing
            rails read as noise. The six stages use the same treatment
            everywhere they appear on the site. */}
        <ol className="mt-11">
          {admissionSteps.map((step) => (
            <li
              key={step.number}
              className="grid gap-x-8 gap-y-2 border-t border-border py-6 sm:grid-cols-[7rem_1fr]"
            >
              <div className="flex items-baseline gap-3 sm:flex-col sm:gap-1.5">
                <span className="mono-label text-primary" data-numeric>
                  {step.number}
                </span>
                <h3 className="font-semibold tracking-tight sm:text-[15px]">
                  {step.title}
                </h3>
              </div>
              <p className="max-w-[64ch] text-[15px] leading-[1.65] text-muted-foreground">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="muted" id="support">
        <SectionHeader
          eyebrow="Student support"
          title="What happens once you land"
          lead="This is where having a team in China rather than only in Pakistan actually matters."
        />
        <div className="mt-11 grid gap-8 md:grid-cols-3">
          {supportPhases.map((phase) => (
            <div key={phase.phase} className="space-y-4">
              <h3 className="border-b border-border pb-3 font-semibold tracking-tight">
                {phase.phase}
              </h3>
              <ul className="space-y-4">
                {phase.items.map((item) => (
                  <li key={item.title} className="space-y-1">
                    <p className="text-[15px] font-medium">{item.title}</p>
                    <p className="text-sm leading-[1.6] text-muted-foreground">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="rounded-lg border border-border bg-card p-8 lg:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-[58ch] space-y-2.5">
              <h2 className="font-display text-[1.75rem] leading-tight">
                Official university information
              </h2>
              <p className="text-[15px] leading-[1.65] text-muted-foreground">
                Always verify programme details, fees and admission requirements
                against the university&rsquo;s own published information before making
                a decision. We encourage it.
              </p>
            </div>
            <Button render={<a href={site.university.officialUrl} target="_blank" rel="noopener noreferrer" />} size="cta" variant="outline" className="shrink-0">
            Visit official website
                <ExternalLink data-arrow="up-right" aria-hidden />
          </Button>
          </div>
        </div>
      </Section>

      <CtaBand
        title="Want to know if you qualify?"
        lead="Send us your results. We'll check them against the current criteria and tell you honestly where you stand."
        action="Check my eligibility"
      />
    </>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-baseline sm:gap-5">
      <dt className="w-24 shrink-0 text-[13px] font-medium text-muted-foreground">
        {label}
      </dt>
      <dd className="text-sm leading-[1.55]">{children}</dd>
    </div>
  );
}
