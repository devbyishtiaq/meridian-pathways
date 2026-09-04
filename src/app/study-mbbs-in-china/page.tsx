import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero, Section, SectionHeader } from "@/components/site/section";
import { CtaBand } from "@/components/site/cta-band";
import { FaqList } from "@/components/site/faq-list";
import { FactText } from "@/components/site/fact";
import { faqs, hbnu } from "@/content/program";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Study MBBS in China",
  description:
    "What Pakistani students should know about studying MBBS in China — the pathway, eligibility, costs, scholarships, timeline and support.",
};

const considerations = [
  {
    title: "English-medium programmes",
    detail:
      "A number of Chinese universities run MBBS programmes taught in English for international students, with Chinese language study alongside for clinical work.",
  },
  {
    title: "Structured admission cycles",
    detail:
      "Intakes and deadlines are published in advance, which makes planning your documents and visa timeline predictable.",
  },
  {
    title: "Cost relative to other destinations",
    detail:
      "China is often considered alongside other overseas options on cost grounds. Actual figures vary by university and city and should always be confirmed in writing.",
  },
  {
    title: "Established international student pathways",
    detail:
      "Universities that regularly enrol international students tend to have processes in place for registration, accommodation and student services.",
  },
];

export default function StudyMbbsInChinaPage() {
  return (
    <>
      <PageHero
        eyebrow="Country & programme overview"
        title="Study MBBS in China"
        lead="An honest overview of the pathway for Pakistani students — what it involves, what it requires, and what to verify before you commit."
      >
        <Button render={<Link href="/free-assessment" />} variant="cta" size="cta">
            Free MBBS Assessment
            <ArrowRight data-arrow="right" aria-hidden />
          </Button>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <SectionHeader
            eyebrow="Why students consider it"
            title="Why Pakistani students look at China"
            lead="These are the reasons students most often give. Whether they apply to you depends on your results, your budget and your plans after graduating."
          />
          <ul className="space-y-7">
            {considerations.map((item) => (
              <li key={item.title} className="flex gap-4">
                <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <Check className="size-3" strokeWidth={3} aria-hidden />
                </span>
                <div className="space-y-1.5">
                  <h3 className="font-semibold tracking-tight">{item.title}</h3>
                  <p className="max-w-[60ch] text-[15px] leading-[1.65] text-muted-foreground">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeader
          eyebrow="The pathway"
          title="What the MBBS pathway looks like"
          lead="From first enquiry to registered student, the route runs through the same six stages regardless of which university you apply to."
        />
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <PathwayCard
            step="Eligibility"
            body="Your intermediate results, any required entrance test, and the university's own admission criteria determine whether you can apply."
          />
          <PathwayCard
            step="Application"
            body="Documents are prepared and submitted to the university within the intake window."
          />
          <PathwayCard
            step="Admission & visa"
            body="If an offer is issued, the student visa process follows, using documents provided by the university."
          />
          <PathwayCard
            step="Arrival & registration"
            body="Travel, arrival, accommodation and campus registration in China."
          />
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-5">
            <p className="eyebrow">General eligibility</p>
            <h2 className="font-display text-[2rem] leading-[1.1] sm:text-[2.375rem]">
              What you generally need
            </h2>
            <p className="max-w-[58ch] text-[17px] leading-[1.65] text-muted-foreground">
              Requirements are set by each university and by Pakistani regulatory
              authorities, and they change between intakes. Treat the list below as
              indicative and let us confirm the current criteria for your cycle.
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

          <div className="space-y-6">
            <div className="rounded-lg border border-border bg-card p-6 lg:p-7">
              <h3 className="font-semibold tracking-tight">Estimated expenses</h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-muted-foreground">
                <FactText fact={hbnu.fees} />
              </p>
              <p className="mt-4 text-sm leading-[1.6] text-muted-foreground">
                We don&rsquo;t publish cost figures we haven&rsquo;t confirmed. You get
                a written breakdown during counselling, based on the university&rsquo;s
                current published figures.
              </p>
            </div>

            <div className="rounded-lg border border-border bg-card p-6 lg:p-7">
              <h3 className="font-semibold tracking-tight">Scholarships</h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-muted-foreground">
                <FactText fact={hbnu.scholarship} />
              </p>
              <Button render={<Link href="/scholarships" />} variant="link" className="mt-3 px-0">
            How scholarship consideration works
                  <ArrowRight data-arrow="right" aria-hidden />
          </Button>
            </div>

            <div className="rounded-lg border border-border bg-card p-6 lg:p-7">
              <h3 className="font-semibold tracking-tight">Admission timeline</h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-muted-foreground">
                <FactText fact={hbnu.intake} />
              </p>
              <Button render={<Link href="/admission-process" />} variant="link" className="mt-3 px-0">
            See the six-stage process
                  <ArrowRight data-arrow="right" aria-hidden />
          </Button>
            </div>
          </div>
        </div>
      </Section>

      {/* Available programmes — built to take more universities without a redesign */}
      <Section tone="muted">
        <SectionHeader
          eyebrow="Available now"
          title={`Currently available through ${site.name}`}
          lead="We represent one university properly rather than listing dozens we don't know. More will be added as we establish direct relationships."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <Link
            href="/hebei-north-university"
            className="group flex flex-col justify-between rounded-lg border border-border bg-card p-7 transition-[box-shadow,border-color] duration-200 hover:border-primary/40 hover:shadow-raise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <div className="space-y-3">
              <p className="eyebrow">MBBS · {site.university.city}</p>
              <h3 className="font-display text-[1.625rem] leading-tight">
                {site.university.name}
              </h3>
              <p className="max-w-[46ch] text-[15px] leading-[1.6] text-muted-foreground">
                English-medium MBBS in {site.university.province}, with full admission
                and arrival support from our team.
              </p>
            </div>
            <span className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
              View HBNU
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden
              />
            </span>
          </Link>

          <div className="flex flex-col justify-center rounded-lg border border-dashed border-border p-7">
            <h3 className="font-semibold tracking-tight text-muted-foreground">
              More universities coming
            </h3>
            <p className="mt-2 max-w-[44ch] text-[15px] leading-[1.6] text-muted-foreground">
              We&rsquo;re expanding carefully. If you&rsquo;re considering a
              university not listed here, ask us during your assessment — we&rsquo;ll
              tell you what we do and don&rsquo;t know about it.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="FAQs"
          title="Common questions"
          align="center"
          className="max-w-2xl"
        />
        <div className="mx-auto mt-10 max-w-3xl">
          <FaqList items={faqs.slice(0, 6)} />
        </div>
        <p className="mt-8 text-center">
          <Button render={<Link href="/faqs" />} variant="link">
            See all FAQs
              <ArrowRight data-arrow="right" aria-hidden />
          </Button>
        </p>
      </Section>

      <CtaBand />
    </>
  );
}

function PathwayCard({ step, body }: { step: string; body: string }) {
  return (
    <div className="border-t-2 border-primary/25 pt-5">
      <h3 className="font-semibold tracking-tight">{step}</h3>
      <p className="mt-2 text-[15px] leading-[1.6] text-muted-foreground">{body}</p>
    </div>
  );
}
