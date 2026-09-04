import type { Metadata } from "next";
import { Clock, ShieldCheck, MessageCircle } from "lucide-react";
import { AssessmentForm } from "@/components/forms/assessment-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free MBBS Assessment",
  description:
    "Send us your academic results and we'll assess whether MBBS at Hebei North University is realistic for you. Free, no obligation.",
};

const assurances = [
  { icon: Clock, text: "Takes about 5 minutes" },
  { icon: ShieldCheck, text: "No cost, no obligation" },
  { icon: MessageCircle, text: "We reply on WhatsApp" },
];

export default function FreeAssessmentPage() {
  return (
    <>
      <div className="border-b border-border">
        <div className="container-page">
          <div className="rail-track py-14 sm:py-16 lg:py-20">
            <span className="rail-line" aria-hidden />
            <div className="relative max-w-3xl space-y-5">
              <span className="rail-tick" aria-hidden />
              <p className="eyebrow">Step 01 of the admission process</p>
              <h1 className="text-balance font-display text-[2.5rem] leading-[1.05] sm:text-[3.25rem]">
                Is MBBS in China right for you?
              </h1>
              <p className="max-w-[58ch] text-[17px] leading-[1.65] text-muted-foreground sm:text-lg">
                Share your results and we&rsquo;ll check them against the
                university&rsquo;s current criteria. If the pathway fits, we&rsquo;ll
                explain the next steps. If it doesn&rsquo;t, we&rsquo;ll tell you that
                instead.
              </p>

              <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-2">
                {assurances.map((item) => (
                  <li
                    key={item.text}
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <item.icon className="size-4 text-primary" aria-hidden />
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="container-page">
        <div className="rail-track py-14 lg:py-20">
          <span className="rail-line" aria-hidden />
            <div className="grid gap-12 lg:grid-cols-[1fr_19rem] lg:gap-16">
              <div className="min-w-0 max-w-2xl">
                <AssessmentForm />
            </div>

            <aside className="h-fit space-y-6 lg:sticky lg:top-28">
              <div className="rounded-lg border border-border bg-card p-6">
                <h2 className="font-semibold tracking-tight">What happens next</h2>
                <ol className="mt-4 space-y-3.5">
                  {[
                    "We review your results against current criteria",
                    "We contact you on WhatsApp with an honest answer",
                    "If it fits, we book a counselling call",
                  ].map((step, i) => (
                    <li key={step} className="flex gap-3 text-sm leading-[1.55]">
                      <span
                        className="mt-px font-mono text-[13px] leading-[1.5] text-primary"
                        data-numeric
                      >
                        {i + 1}
                      </span>
                      <span className="text-muted-foreground">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-lg border border-border bg-muted/40 p-6">
                <h2 className="font-semibold tracking-tight">Prefer to just ask?</h2>
                <p className="mt-2.5 text-sm leading-[1.6] text-muted-foreground">
                  Message us on WhatsApp at{" "}
                  <a
                    href={site.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
                    data-numeric
                  >
                    {site.contact.whatsapp}
                  </a>{" "}
                  — though the form gets you a properly checked answer faster.
                </p>
              </div>

              <p className="text-[13px] leading-[1.6] text-muted-foreground">
                Your details are used only to assess your application and contact you
                about it.
              </p>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
