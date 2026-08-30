import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/site/brand-icons";
import { Button } from "@/components/ui/button";
import { primaryCta, site } from "@/lib/site";

/**
 * The closing CTA repeated across pages. One CTA style, repeated — competing
 * button treatments would dilute the primary action.
 */
export function CtaBand({
  title = "Ready to explore MBBS in China?",
  lead = "Start with a free assessment. Share your academic details and our team will review your profile and explain the options actually open to you.",
  action = primaryCta.label,
  href = primaryCta.href,
}: {
  title?: string;
  lead?: string;
  action?: string;
  href?: string;
}) {
  return (
    <section className="bg-[var(--ink)] text-[var(--ink-foreground)]">
      <div className="container-page py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance font-display text-[2.125rem] leading-[1.08] sm:text-[2.75rem]">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-[58ch] text-[17px] leading-[1.65] text-[var(--ink-muted)]">
            {lead}
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button render={<Link href={href} />} variant="onInk" size="xl" className="w-full sm:w-auto">
            {action}
                <ArrowRight aria-hidden />
          </Button>
            <Button render={<a href={site.contact.whatsappUrl} target="_blank" rel="noopener noreferrer" />} variant="outlineInk" size="xl" className="w-full sm:w-auto">
            <WhatsAppIcon className="size-4" />
                Message on WhatsApp
          </Button>
          </div>
          <p className="mt-6 text-[13px] text-[var(--ink-muted)]">
            No cost, no obligation. We reply on WhatsApp.
          </p>
        </div>
      </div>
    </section>
  );
}
