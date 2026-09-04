import Link from "next/link";
import { Mail } from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  WeChatIcon,
  WhatsAppIcon,
} from "@/components/site/brand-icons";
import { nav, site } from "@/lib/site";
import { Wordmark } from "./wordmark";

const resourceLinks = [
  { label: "Free Assessment", href: "/free-assessment" },
  { label: "Application Form", href: "/application" },
  { label: "FAQs", href: "/faqs" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container-page py-14 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div className="space-y-4">
            <Wordmark />
            <p className="max-w-[38ch] text-sm leading-[1.6] text-muted-foreground">
              An education and admissions consultancy helping Pakistani students
              explore MBBS opportunities at {site.university.name}, with support from
              application through arrival in {site.university.country}.
            </p>
          </div>

          <nav aria-label="Footer" className="space-y-3">
            <h2 className="eyebrow">Explore</h2>
            <ul className="space-y-2.5">
              {nav.slice(1).map((item) => (
                <li key={item.href}>
                  <FooterLink href={item.href}>{item.label}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Apply" className="space-y-3">
            <h2 className="eyebrow">Apply</h2>
            <ul className="space-y-2.5">
              {resourceLinks.map((item) => (
                <li key={item.href}>
                  <FooterLink href={item.href}>{item.label}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-3">
            <h2 className="eyebrow">Contact</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={site.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <WhatsAppIcon className="size-4 shrink-0" />
                  <span data-numeric>{site.contact.whatsapp}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2 text-muted-foreground">
                <WeChatIcon className="size-4 shrink-0" />
                {site.contact.wechat}
              </li>
              <li>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="inline-flex max-w-full items-start gap-2 break-words text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <Mail className="size-4 shrink-0" aria-hidden />
                  {site.contact.email}
                </a>
              </li>
            </ul>
            <div className="flex items-center gap-2 pt-1">
              <SocialLink href={site.contact.instagramUrl} label="Instagram">
                <InstagramIcon className="size-4" />
              </SocialLink>
              <SocialLink href={site.contact.facebookUrl} label="Facebook">
                <FacebookIcon className="size-4" />
              </SocialLink>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="max-w-[68ch] text-xs leading-relaxed text-muted-foreground">
            {site.name} is an independent consultancy and is not an agent of, or
            affiliated with, {site.university.name}. Admission decisions rest with
            the university.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      {children}
    </Link>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex size-8 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors duration-150 hover:bg-background hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      {children}
    </a>
  );
}

