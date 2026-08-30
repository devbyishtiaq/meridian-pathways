/**
 * Single source of truth for contact details, navigation and CTAs.
 * Change a phone number here and it changes everywhere on the site.
 */

export const site = {
  name: "Meridian Pathways",
  tagline: "Your Path to Global Opportunities",
  description:
    "Guidance for Pakistani students exploring MBBS at Hebei North University in China — from free assessment through application, visa and arrival support.",
  url: "https://meridianpathways.com", // TODO: replace with the live domain

  contact: {
    whatsapp: "+86 190 3023 6020",
    whatsappUrl: "https://wa.me/8619030236020",
    wechat: "MERIDIAN_PATHWAYS",
    email: "meridianpathwaysofficial@gmail.com",
    instagram: "@meridianpathwaysofficial",
    instagramUrl: "https://instagram.com/meridianpathwaysofficial",
    facebook: "@meridianpathwaysofficial",
    facebookUrl: "https://facebook.com/meridianpathwaysofficial",
  },

  university: {
    name: "Hebei North University",
    short: "HBNU",
    city: "Zhangjiakou",
    province: "Hebei Province",
    country: "China",
    officialUrl: "https://www.hebeinu.edu.cn/", // TODO: verify official English admissions URL
  },
} as const;

/**
 * `label` is the full name (footer, mobile menu, page titles).
 * `short` is what the desktop header uses — eight full-length labels plus a
 * CTA do not fit on one row, and wrapped nav items read as broken.
 */
export const nav = [
  { label: "Home", short: "Home", href: "/" },
  { label: "Study MBBS in China", short: "MBBS in China", href: "/study-mbbs-in-china" },
  { label: "Hebei North University", short: "HBNU", href: "/hebei-north-university" },
  { label: "Scholarships", short: "Scholarships", href: "/scholarships" },
  { label: "Admission Process", short: "Admissions", href: "/admission-process" },
  { label: "Student Support", short: "Support", href: "/student-support" },
  { label: "About Us", short: "About", href: "/about" },
  { label: "Contact", short: "Contact", href: "/contact" },
] as const;

/**
 * The funnel's primary action. Deliberately the only accent-coloured
 * button on any given screen — the Application Form is intentionally
 * NOT in the main navigation; it comes after counselling.
 */
export const primaryCta = {
  label: "Free MBBS Assessment",
  href: "/free-assessment",
} as const;

export function whatsappLink(message?: string) {
  const base = site.contact.whatsappUrl;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
