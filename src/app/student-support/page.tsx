import type { Metadata } from "next";
import { PageHero, Section, SectionHeader } from "@/components/site/section";
import { CtaBand } from "@/components/site/cta-band";
import { supportPhases } from "@/content/program";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Student Support",
  description:
    "Support before departure, on arrival in China, and throughout your studies — pre-departure guidance, airport pickup, accommodation, registration and ongoing help.",
};

export default function StudentSupportPage() {
  return (
    <>
      <PageHero
        eyebrow="Student support"
        title="Support that continues after you land"
        lead={`Most consultancies are finished once your application is submitted. Ours has a team in ${site.university.country} — which is precisely when students need help most.`}
      />

      <Section>
        <SectionHeader
          eyebrow="Three phases"
          title="What support actually covers"
          lead="Concrete things we do, not vague assurances of assistance."
        />

        <div className="mt-12 space-y-14">
          {supportPhases.map((phase, i) => (
            <div
              key={phase.phase}
              className="grid gap-8 lg:grid-cols-[16rem_1fr] lg:gap-14"
            >
              <div className="lg:sticky lg:top-28 lg:h-fit">
                <p className="eyebrow" data-numeric>
                  Phase {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-display text-[1.75rem] leading-tight">
                  {phase.phase}
                </h3>
              </div>

              <ul className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-3">
                {phase.items.map((item) => (
                  <li key={item.title} className="bg-card p-6">
                    <h4 className="font-semibold tracking-tight">{item.title}</h4>
                    <p className="mt-2.5 text-sm leading-[1.65] text-muted-foreground">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="ink">
        <div className="mx-auto max-w-3xl space-y-5 text-center">
          <p className="eyebrow text-[var(--ink-muted)]">Why it matters</p>
          <h2 className="font-display text-[2rem] leading-[1.1] sm:text-[2.5rem]">
            The hardest part isn&rsquo;t the application
          </h2>
          <p className="mx-auto max-w-[62ch] text-[17px] leading-[1.7] text-[var(--ink-muted)]">
            It&rsquo;s landing in an unfamiliar country, in a language you don&rsquo;t
            yet speak, with registration deadlines and accommodation to sort in your
            first week. Having someone on the ground in {site.university.city} at that
            moment is the difference between a difficult start and a manageable one.
          </p>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
