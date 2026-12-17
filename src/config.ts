/**
 * Business details. Replace every [PLACEHOLDER] before going live.
 * WhatsApp number: international format, digits only is fine (e.g. 923001234567).
 */
export const site = {
  name: "Avenir Uni",
  url: import.meta.env.VITE_SITE_URL || "https://www.example.com",
  whatsappNumber: "601125642183",
  whatsappDisplay: "+60 11-2564 2183",
  whatsappGreeting: "Hi Avenir Uni! I'd like a consultation about studying in Malaysia.",
  email: "info@avenieruni.com",
  /** Consultation-form submissions are emailed here (see src/lib/submit.ts). */
  leadEmail: "info@websaura.com",
  address: "Jalan Subang 1, Subang Jaya, 47600 Selangor, Malaysia",
  hours: [
    { days: "Mon – Thu", time: "9 AM – 7 PM" },
    { days: "Friday", time: "9 AM – 6 PM" },
    { days: "Saturday", time: "9 AM – 4 PM" },
    { days: "Sunday", time: "Closed" },
  ],
  bio: "Avenir Uni helps Pakistani students get admission to universities in Malaysia, from choosing a course to landing on campus.",
} as const;

export type SocialKey = "facebook" | "instagram" | "tiktok" | "linkedin" | "youtube";

// TODO: replace with your real profile URLs. Remove any you don't use.
export const socials: { key: SocialKey; label: string; href: string }[] = [
  { key: "facebook", label: "Facebook", href: "https://www.facebook.com/" },
  { key: "instagram", label: "Instagram", href: "https://www.instagram.com/" },
  { key: "tiktok", label: "TikTok", href: "https://www.tiktok.com/" },
  { key: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/" },
  { key: "youtube", label: "YouTube", href: "https://www.youtube.com/" },
];

/** Nav links. `href` = a separate page; otherwise it scrolls to the section with that id on the home page. */
/** `xlOnly` links are hidden from the desktop bar between 1024 and 1280px to keep it on one line (still in the mobile menu and footer). */
export const NAV: { id: string; label: string; href?: string; xlOnly?: boolean }[] = [
  { id: "about", label: "About", href: "/about" },
  { id: "why-malaysia-page", label: "Why Malaysia", href: "/why-malaysia" },
  { id: "universities", label: "Universities" },
  { id: "services", label: "Services", href: "/services" },
  { id: "how-it-works", label: "How It Works", xlOnly: true },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
];
