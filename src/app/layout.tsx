import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { Toaster } from "@/components/ui/sonner";
import { site } from "@/lib/site";
import "./globals.css";

/**
 * Display — Archivo, carried on its width axis rather than its weight.
 * Set expanded (`font-stretch: 112%`) at heading sizes it reads as map-plate
 * lettering: the register of a chart legend, not a magazine masthead.
 */
const archivo = Archivo({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

/** Body/UI — institutional rather than neutral. */
const plexSans = IBM_Plex_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/** Coordinates, degrees, phone numbers, eyebrows — everything measured. */
const plexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Study MBBS in China`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  openGraph: {
    title: `${site.name} — Study MBBS in China`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "en_PK",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plexSans.variable} ${archivo.variable} ${plexMono.variable} h-full antialiased`}
    >
      {/* Browser extensions (password managers, colour pickers, Grammarly and
          friends) stamp their own attributes onto <body> after the server HTML
          lands but before React hydrates, which React reports as a mismatch.
          suppressHydrationWarning is one level deep — it covers this element's
          own attributes only, so real mismatches inside the app still surface. */}
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
