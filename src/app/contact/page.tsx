import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  WeChatIcon,
  WhatsAppIcon,
} from "@/components/site/brand-icons";
import { Button } from "@/components/ui/button";
import { PageHero, Section } from "@/components/site/section";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Meridian Pathways on WhatsApp, WeChat, email, Instagram or Facebook about MBBS admissions in China.",
};

const channels = [
  {
    icon: WhatsAppIcon,
    label: "WhatsApp",
    value: site.contact.whatsapp,
    href: whatsappLink("Hello Meridian Pathways, I'd like to ask about MBBS in China."),
    detail: "Fastest way to reach us. We reply during Pakistan and China hours.",
    numeric: true,
    external: true,
  },
  {
    icon: Mail,
    label: "Email",
    value: site.contact.email,
    href: `mailto:${site.contact.email}`,
    detail: "For documents and anything you'd rather put in writing.",
    numeric: false,
    external: false,
  },
  {
    icon: InstagramIcon,
    label: "Instagram",
    value: site.contact.instagram,
    href: site.contact.instagramUrl,
    detail: "Updates, student stories and answers to common questions.",
    numeric: false,
    external: true,
  },
  {
    icon: FacebookIcon,
    label: "Facebook",
    value: site.contact.facebook,
    href: site.contact.facebookUrl,
    detail: "Announcements and intake updates.",
    numeric: false,
    external: true,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={`Talk to ${site.name}`}
        lead="Ask us anything about MBBS in China — eligibility, costs, timelines, or what life in Zhangjiakou is actually like. No obligation."
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <ul className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
            {channels.map((channel) => (
              <li key={channel.label} className="bg-card">
                <a
                  href={channel.href}
                  {...(channel.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="flex h-full flex-col gap-2.5 p-6 transition-colors duration-150 hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring lg:p-7"
                >
                  <span className="flex size-9 items-center justify-center rounded-md border border-border bg-background text-primary">
                    <channel.icon className="size-[18px]" aria-hidden />
                  </span>
                  <span className="eyebrow mt-1">{channel.label}</span>
                  <span
                    className="break-all text-[15px] font-medium"
                    {...(channel.numeric ? { "data-numeric": true } : {})}
                  >
                    {channel.value}
                  </span>
                  <span className="text-sm leading-[1.6] text-muted-foreground">
                    {channel.detail}
                  </span>
                </a>
              </li>
            ))}

            {/* WeChat has no link target — rendered as a copyable ID, not a dead link */}
            <li className="bg-card sm:col-span-2">
              <div className="flex flex-col gap-2.5 p-6 lg:p-7">
                <span className="flex size-9 items-center justify-center rounded-md border border-border bg-background text-primary">
                  <WeChatIcon className="size-[18px]" />
                </span>
                <span className="eyebrow mt-1">WeChat</span>
                <span className="text-[15px] font-medium">{site.contact.wechat}</span>
                <span className="text-sm leading-[1.6] text-muted-foreground">
                  Search this ID in WeChat to add us. Often easiest for families already
                  in contact with students in China.
                </span>
              </div>
            </li>
          </ul>

          <aside className="h-fit rounded-lg border border-border bg-muted/40 p-7 lg:sticky lg:top-28 lg:p-8">
            <h2 className="font-display text-[1.625rem] leading-tight">
              Get a proper answer, faster
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-muted-foreground">
              If your question is about whether you qualify, the assessment form gets
              you a real answer more quickly than a message will — it gives us your
              results up front so we can check them properly.
            </p>
            <Button render={<Link href="/free-assessment" />} variant="cta" size="cta" className="mt-6 w-full">
            Free MBBS Assessment
                <ArrowRight data-arrow="right" aria-hidden />
          </Button>
          </aside>
        </div>
      </Section>
    </>
  );
}

