// Content for the Why Malaysia page (/why-malaysia). Edit freely, no component changes needed.
import {
  Building2,
  Globe2,
  GraduationCap,
  Languages,
  ShieldCheck,
  UtensilsCrossed,
  Wallet,
  type LucideIcon,
} from "lucide-react";

/** Words that rotate in the hero headline: "Study somewhere ___." */
export const heroWords = ["affordable.", "English-speaking.", "halal-friendly.", "safe.", "world-class."];

/** Scrolling chips under the hero. */
export const marquee = [
  "English-taught degrees",
  "Halal food everywhere",
  "UK & Australian branch campuses",
  "Intakes almost every month",
  "Part-time work in breaks",
  "Kuala Lumpur city life",
  "Beaches & rainforests",
  "MQA-accredited programs",
  "A short flight from Pakistan",
];

export const glance = [
  { value: "13 + 3", label: "states and federal territories" },
  { value: "9", label: "months a year with high intake availability" },
  { value: "20 hrs", label: "a week of part-time work in semester breaks" },
  { value: "MQA", label: "national quality agency for degrees" },
];

export type Reason = {
  icon: LucideIcon;
  title: string;
  text: string;
  /** Visual style of the bento tile. */
  tone: "navy" | "teal" | "light";
  /** Takes two columns on large screens. */
  wide?: boolean;
};

export const reasons: Reason[] = [
  {
    icon: GraduationCap,
    title: "World-class universities",
    text: "Higher education is overseen by the Ministry of Higher Education, and the Malaysian Qualifications Agency (MQA) accredits programs. You can also study at Malaysian branch campuses of well-known UK and Australian universities.",
    tone: "navy",
    wide: true,
  },
  {
    icon: Wallet,
    title: "Affordable to study and live",
    text: "Tuition and day-to-day costs are often far lower than in the UK, Australia or Canada.",
    tone: "light",
  },
  {
    icon: Languages,
    title: "English everywhere",
    text: "English is the language of teaching and widely used in business, so you won't need to learn a new language.",
    tone: "light",
  },
  {
    icon: UtensilsCrossed,
    title: "Halal food, everywhere",
    text: "A Muslim-majority country where halal food is the norm and campuses have prayer rooms. It feels close to home.",
    tone: "teal",
  },
  {
    icon: Building2,
    title: "Modern and multicultural",
    text: "Malay, Chinese and Indian cultures side by side. Glass towers in Kuala Lumpur, with beaches, islands and rainforests a short trip away.",
    tone: "light",
  },
  {
    icon: ShieldCheck,
    title: "Safe and stable",
    text: "A politically stable, peaceful country with excellent infrastructure, which gives families peace of mind.",
    tone: "light",
  },
  {
    icon: Globe2,
    title: "Gateway to Asia",
    text: "Kuala Lumpur is a major travel hub for Southeast Asia, with direct flights to Pakistan and cheap trips across the region.",
    tone: "navy",
    wide: true,
  },
];

// Student budget estimates in RM per month. Prices vary by city and change over time.
export type CostItem = { label: string; amount: number; note: string };
export const monthlyCosts: CostItem[] = [
  { label: "Room rent", amount: 450, note: "single room, shared house or hostel" },
  { label: "Eating out", amount: 350, note: "about RM 8–15 a meal" },
  { label: "Groceries", amount: 250, note: "basics for breakfast and snacks" },
  { label: "Public transport", amount: 100, note: "student discounts often apply" },
];

// TODO: confirm (RM, approximate).
export const basket = [
  { item: "Meal for one", price: "RM 8–15" },
  { item: "Loaf of bread", price: "RM 3–4" },
  { item: "Rice, 1 kg", price: "RM 3–5" },
  { item: "10 eggs", price: "RM 4–6" },
  { item: "Whole chicken", price: "RM 12–18" },
  { item: "Milk, 1 litre", price: "RM 7" },
];

export const work = [
  {
    title: "While you study",
    points: [
      "International students can usually work up to 20 hours a week during semester breaks.",
      "You need approval first. Your university applies to immigration for you.",
      "Great for pocket money and work experience, but not for paying all your fees.",
    ],
  },
  {
    title: "After you graduate",
    points: [
      "You can apply for jobs and interviews in Malaysia like any graduate.",
      "Your employer applies for your work permit under Malaysian rules.",
      "Good grades and in-demand skills give you the best chance.",
    ],
  },
];

export const malaysiaFaqs = [
  {
    q: "Where is Malaysia?",
    a: "Malaysia is in Southeast Asia, next to Singapore, Thailand and Indonesia. It has two regions, Peninsular Malaysia and East Malaysia (on the island of Borneo), and is made up of 13 states and 3 federal territories. Kuala Lumpur, the capital, is a direct flight from major cities in Pakistan.",
  },
  {
    q: "When are the intakes, and when should I apply?",
    a: "Malaysia has intakes almost every month. January to May, July, September and October are the busiest; June and August have fewer, and November and December only a few. Each university has its own months, for example Sunway in February, May and September, or Monash in February, July and October. Start your application and documents 3 to 4 months before the intake you want, so there's time for your offer letter and EMGS student pass.",
  },
  {
    q: "Are Malaysian degrees recognised in Pakistan?",
    a: "Programs accredited by the MQA are recognised internationally. If you plan to work or study further in Pakistan, check that your degree can be attested by the HEC. We help you choose universities and programs where this won't be a problem.",
  },
  {
    q: "Can I work while I study?",
    a: "Yes, with limits. International students can usually work up to 20 hours a week during semester breaks, with approval from immigration arranged through the university. Rules can change, so we'll explain the current ones when you apply.",
  },
  {
    q: "Can I work in Malaysia after graduating?",
    a: "You can apply for jobs once you graduate. If you get an offer, your employer applies for your work permit, and Malaysian work-permit rules apply. Strong grades and skills that are in demand make a big difference.",
  },
  {
    q: "How much does it cost to live in Malaysia?",
    a: "Living costs are friendly on the wallet. As a rough guide, many students spend around RM 1,150 a month on rent, food and transport, depending on the city. See the monthly budget above, and we'll give you a detailed breakdown for your chosen university.",
  },
];
