import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ApplicationForm } from "@/components/forms/application-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Application Form",
  // Not indexed: this page comes after counselling, not from a search result.
  robots: { index: false, follow: true },
  description:
    "Full MBBS application form for students who have completed assessment and counselling with Meridian Pathways.",
};

export default function ApplicationPage() {
  return (
    <>
      <div className="border-b border-border">
        <div className="container-page">
          <div className="rail-track py-14 sm:py-16 lg:py-20">
            <span className="rail-line" aria-hidden />
            <div className="relative max-w-3xl space-y-5">
              <span className="rail-tick" aria-hidden />
              <p className="eyebrow">Step 03 of the admission process</p>
              <h1 className="text-balance font-display text-[2.5rem] leading-[1.05] sm:text-[3.25rem]">
                Application form
              </h1>
              <p className="max-w-[58ch] text-[17px] leading-[1.65] text-muted-foreground sm:text-lg">
                For students who have completed assessment and counselling and have
                decided to proceed with an application to {site.university.name}.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container-page">
        <div className="rail-track py-14 lg:py-20">
          <span className="rail-line" aria-hidden />
            <div className="grid gap-12 lg:grid-cols-[1fr_19rem] lg:gap-16">
              <div className="min-w-0 max-w-2xl space-y-10">
                {/* Gate notice — the funnel depends on this form not being step one */}
                <div className="flex gap-3 rounded-lg border border-border bg-accent/40 p-5">
                  <Info className="mt-0.5 size-[18px] shrink-0 text-primary" aria-hidden />
                  <div className="space-y-2">
                    <h2 className="font-semibold tracking-tight">
                      Haven&rsquo;t had your assessment yet?
                    </h2>
                    <p className="text-sm leading-[1.6] text-muted-foreground">
                      Start there instead. This form asks for passport details and full
                      academic history — there&rsquo;s no reason to give us any of that
                      until we&rsquo;ve confirmed the pathway is right for you.
                    </p>
                    <Button render={<Link href="/free-assessment" />} variant="link" className="px-0">
                Go to the free assessment
                        <ArrowRight data-arrow="right" aria-hidden />
              </Button>
                  </div>
                </div>

                <ApplicationForm />
            </div>

            <aside className="h-fit space-y-6 lg:sticky lg:top-28">
              <div className="rounded-lg border border-border bg-card p-6">
                <h2 className="font-semibold tracking-tight">Before you start</h2>
                <ul className="mt-4 space-y-3 text-sm leading-[1.55] text-muted-foreground">
                  {[
                    "Your passport, for the number and expiry date",
                    "Matric and FSc certificates or results",
                    "MDCAT result, if you have one",
                    "A passport-size photograph",
                    "Emergency contact details",
                  ].map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-[13px] leading-[1.6] text-muted-foreground">
                Details are used solely to prepare and submit your university application.
                Documents are checked by our team before submission.
              </p>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
