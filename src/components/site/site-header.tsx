"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu } from "lucide-react";
import { WhatsAppIcon } from "@/components/site/brand-icons";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { nav, primaryCta, site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Wordmark } from "./wordmark";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/88 backdrop-blur-md supports-[backdrop-filter]:bg-background/72">
      {/* Contact strip — WhatsApp and WeChat are how students actually reach out */}
      <div className="hidden border-b border-border/60 bg-muted/40 lg:block">
        <div className="container-page mono-label flex h-9 items-center justify-end gap-5">
          <a
            href={site.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 uppercase text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <WhatsAppIcon className="size-3.5" />
            WhatsApp
            <span className="normal-case text-foreground/70" data-numeric>
              {site.contact.whatsapp}
            </span>
          </a>
          <span className="h-3 w-px bg-border" aria-hidden />
          <span className="uppercase text-muted-foreground">
            WeChat{" "}
            <span className="text-foreground/70">{site.contact.wechat}</span>
          </span>
        </div>
      </div>

      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Link
          href="/"
          // The ring stays — a keyboard user has to be able to see where focus
          // is — but it was the only one on the site at offset-4 on a 2px
          // radius, which drew a big hard rectangle around the wordmark. Same
          // softened treatment as the buttons, sized to hug the mark.
          className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <Wordmark />
        </Link>

        {/* Desktop nav — 8 items is too many for one row at this width,
            so the less-trafficked pages live in the footer instead. */}
        <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                // Active gets an underline rule rather than a filled pill —
                // the same hairline vocabulary the rest of the page uses.
                //
                // The rule wipes rather than fades: it grows from the left on
                // hover, and retracts to the right on leave (the origin flips
                // with the hover state). Moving along the nav therefore reads
                // as one line travelling with the cursor rather than eight
                // separate lines blinking on and off.
                "relative whitespace-nowrap rounded-sm px-2.5 py-1.5 text-[13px] font-medium transition-colors duration-150 after:absolute after:inset-x-2.5 after:-bottom-px after:h-px after:origin-right after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 after:ease-out hover:after:origin-left hover:after:scale-x-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:after:origin-left focus-visible:after:scale-x-100",
                isActive(item.href)
                  ? "text-foreground after:scale-x-100"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {item.short}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button render={<Link href={primaryCta.href} />} variant="cta" size="cta" className="hidden sm:inline-flex">
            {primaryCta.label}
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button variant="outline" size="icon-lg" className="lg:hidden">
                  <Menu aria-hidden />
                  <span className="sr-only">Open menu</span>
                </Button>
              }
            />
            <SheetContent side="right" className="w-[min(20rem,88vw)] p-0">
              <SheetTitle className="sr-only">Navigation</SheetTitle>
              <div className="flex h-full flex-col">
                <div className="border-b border-border px-6 py-5">
                  <Wordmark />
                </div>

                <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-3 py-4">
                  {nav.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "block rounded-md px-3 py-2.5 text-[15px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        isActive(item.href)
                          ? "bg-accent text-accent-foreground"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground",
                      )}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>

                <div className="space-y-3 border-t border-border px-6 py-5">
                  <Button
                    render={
                      <Link href={primaryCta.href} onClick={() => setOpen(false)} />
                    }
                    variant="cta"
                    size="cta"
                    className="w-full"
                  >
                    {primaryCta.label}
                  </Button>
                  <a
                    href={site.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-md border border-border py-2.5 text-sm font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground"
                  >
                    <WhatsAppIcon className="size-4" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
