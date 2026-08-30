import type { Metadata } from "next";
import { PageHero, Section } from "@/components/site/section";
import { CtaBand } from "@/components/site/cta-band";
import { FaqList } from "@/components/site/faq-list";
import { faqs } from "@/content/program";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Answers to common questions about MBBS at Hebei North University — eligibility, MDCAT, costs, scholarships, timelines, and arrival support.",
};

export default function FaqsPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQs"
        title="Questions we get asked most"
        lead="Straight answers, including the ones that aren't what you might want to hear."
      />

      <Section>
        <div className="mx-auto max-w-3xl">
          {/* The accordion triggers render as h3; this keeps heading order valid. */}
          <h2 className="sr-only">All frequently asked questions</h2>
          <FaqList items={faqs} />
          <p className="mt-10 text-[15px] leading-[1.65] text-muted-foreground">
            Question not answered here? Message us on WhatsApp — we&rsquo;d rather
            answer it directly than have you decide on a guess.
          </p>
        </div>
      </Section>

      {/* FAQ structured data — helps these answers surface directly in search */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          }),
        }}
      />

      <CtaBand />
    </>
  );
}
