import type { Metadata } from "next";
import { PageHero, Section, SectionHeader } from "@/components/site/section";
import { CtaBand } from "@/components/site/cta-band";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meridian Pathways is an education and admissions consultancy helping Pakistani students explore and pursue MBBS opportunities in China.",
};

const approach = [
  {
    title: "Transparency",
    detail:
      "We publish what we can verify and say plainly when something is unconfirmed. No invented rankings, no fee figures we haven't checked, no guaranteed outcomes.",
  },
  {
    title: "Guidance",
    detail:
      "Structured, stage-by-stage support so you always know where your application stands and what happens next — rather than waiting on messages that never come.",
  },
  {
    title: "Student Support",
    detail:
      "Help that continues past the application: visa, travel, arrival, registration, and a point of contact once you're in China.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={`About ${site.name}`}
        lead={`An education and admissions consultancy focused initially on helping Pakistani students explore and pursue MBBS opportunities in ${site.university.country}.`}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <SectionHeader eyebrow="Our mission" title="Why we exist" />
          <div className="max-w-[64ch] space-y-5 text-[17px] leading-[1.7] text-muted-foreground">
            <p className="text-[19px] leading-[1.6] text-foreground">
              To make international medical education more accessible through
              transparent information, structured admissions guidance and student
              support from Pakistan to China.
            </p>
            <p>
              Studying medicine abroad is one of the largest decisions a family makes,
              and it is frequently made on incomplete or unreliable information. Fee
              figures circulate without sources. Scholarships get promised that were
              never anyone&rsquo;s to promise. Students arrive to find that the support
              they were told about does not exist.
            </p>
            <p>
              We started {site.name} to work differently: verify before publishing,
              explain the process honestly, and stay involved after the application is
              submitted.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeader
          eyebrow="Our approach"
          title="Three things we hold to"
          align="center"
          className="max-w-2xl"
        />
        <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">
          {approach.map((item) => (
            <div key={item.title} className="bg-background p-7 lg:p-8">
              <h3 className="font-display text-[1.5rem] leading-tight">{item.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-muted-foreground">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/*
        TEAM SECTION — intentionally left as a placeholder.
        Only add real people with real roles. Fabricated team members are the
        fastest way to lose a family's trust when they check.
        Suggested roles: Founder · Admissions Team · China Operations
      */}
      <Section>
        <div className="rounded-lg border border-dashed border-border p-8 text-center lg:p-12">
          <p className="eyebrow">Team</p>
          <h2 className="mx-auto mt-3 max-w-[36ch] font-display text-[1.75rem] leading-tight">
            Add your team here — real names and real roles only
          </h2>
          <p className="mx-auto mt-4 max-w-[58ch] text-[15px] leading-[1.65] text-muted-foreground">
            Placeholder section. Send us the actual people — founder, admissions team,
            China operations — with names, roles and photos, and this becomes a real
            team section. Left empty rather than filled with invented staff.
          </p>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
