import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col justify-center py-20">
      <div className="max-w-xl space-y-5">
        <p className="eyebrow">404</p>
        <h1 className="font-display text-[2.5rem] leading-[1.06] sm:text-[3rem]">
          We couldn&rsquo;t find that page
        </h1>
        <p className="text-[17px] leading-[1.65] text-muted-foreground">
          The page may have moved, or the link may be out of date. Start from the
          homepage, or go straight to the assessment.
        </p>
        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <Button render={<Link href="/free-assessment" />} variant="cta" size="cta">
            Free MBBS Assessment
            <ArrowRight data-arrow="right" aria-hidden />
          </Button>
          <Button render={<Link href="/" />} variant="outline" size="cta">
            Back to home
          </Button>
        </div>
      </div>
    </div>
  );
}
