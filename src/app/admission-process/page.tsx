import type { Metadata } from "next";
import { PageHero, Section } from "@/components/site/section";
import { CtaBand } from "@/components/site/cta-band";
import { admissionSteps } from "@/content/program";

export const metadata: Metadata = {
  title: "Admission Process",
  description:
    "The six-stage MBBS admission process — free assessment, counselling, documents, application, admission and visa, arrival in China.",
};

export default function AdmissionProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="How we work"
        title="The admission process, stage by stage"
        lead="Six stages from first enquiry to your first day on campus. You always know which stage you're in, what we're doing, and what we need from you."
      />

      <Section>
        <ol className="space-y-0">
          {admissionSteps.map((step, i) => (
            <li
              key={step.number}
              className="grid gap-5 border-t border-border py-9 first:border-t-0 first:pt-0 sm:grid-cols-[auto_1fr] sm:gap-10 lg:py-11"
            >
              <div className="flex items-start gap-4 sm:w-44 sm:flex-col sm:gap-2">
                <span
                  className="font-display text-[2.75rem] leading-none text-primary/85 sm:text-[3.25rem]"
                  data-numeric
                >
                  {step.number}
                </span>
                <span className="mt-2 text-[13px] font-medium uppercase tracking-[0.1em] text-muted-foreground sm:mt-0">
                  {step.summary}
                </span>
              </div>

              <div className="space-y-3">
                <h2 className="font-display text-[1.75rem] leading-tight sm:text-[2rem]">
                  {step.title}
                </h2>
                <p className="max-w-[64ch] text-[17px] leading-[1.65] text-muted-foreground">
                  {step.detail}
                </p>
                {i === 0 ? (
                  <p className="max-w-[64ch] pt-1 text-[15px] leading-[1.6] text-muted-foreground">
                    This stage costs nothing and commits you to nothing. If your profile
                    doesn&rsquo;t fit, we say so rather than pushing you into an
                    application that won&rsquo;t succeed.
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="muted">
        <div className="mx-auto max-w-2xl space-y-4 text-center">
          <h2 className="font-display text-[1.875rem] leading-[1.15] sm:text-[2.125rem]">
            Assessment first, application later
          </h2>
          <p className="text-[16px] leading-[1.65] text-muted-foreground">
            The full application form comes after counselling — not on day one. There is
            no point collecting your passport details and emergency contacts before we
            have established that the pathway is right for you.
          </p>
        </div>
      </Section>

      <CtaBand
        title="Start at stage one"
        lead="The free assessment takes a few minutes and tells you whether the rest of the process is worth your time."
      />
    </>
  );
}
