import {
  Award,
  BadgeCheck,
  BedDouble,
  Compass,
  FileCheck,
  Languages,
  MessagesSquare,
  PlaneTakeoff,
  ShieldCheck,
  Wallet,
  type LucideIcon,
} from "lucide-react";

type Card = { icon: LucideIcon; title: string; text: string };

export const whyMalaysia: Card[] = [
  {
    icon: Languages,
    title: "English-taught degrees",
    text: "Most programs are taught fully in English, the language employers everywhere look for.",
  },
  {
    icon: Wallet,
    title: "Affordable fees and living",
    text: "Tuition and living costs are often lower than in the UK, Australia or Canada.",
  },
  {
    icon: Award,
    title: "Globally recognised universities",
    text: "Internationally accredited universities, including branch campuses of UK and Australian universities.",
  },
  {
    icon: ShieldCheck,
    title: "Safe, Muslim-friendly country",
    text: "A welcoming Muslim-majority country with halal food everywhere and prayer facilities on campus.",
  },
];

export const services: Card[] = [
  {
    icon: MessagesSquare,
    title: "Profile assessment",
    text: "We review your grades, budget and goals, then tell you honestly where you can get in.",
  },
  {
    icon: Compass,
    title: "University & course selection",
    text: "A shortlist of universities and programs that fit your profile, budget and career plans.",
  },
  {
    icon: FileCheck,
    title: "Application & offer letter",
    text: "We prepare and submit your application and follow up until your offer letter arrives.",
  },
  {
    icon: BadgeCheck,
    title: "EMGS student visa support",
    text: "Step-by-step help with the EMGS visa application, documents and medical check.",
  },
  {
    icon: BedDouble,
    title: "Accommodation",
    text: "Guidance on on-campus and nearby housing so you have a place to stay before you fly.",
  },
  {
    icon: PlaneTakeoff,
    title: "Pre-departure guidance",
    text: "Packing list, travel tips and what to expect when you land, so day one feels easy.",
  },
];

export const steps = [
  {
    title: "Consultation",
    text: "Tell us about your grades, budget and goals. We suggest universities and programs that fit.",
  },
  {
    title: "Choose your university",
    text: "Compare your shortlist, fees and intakes, then pick the one that's right for you.",
  },
  {
    title: "Apply and get your offer letter",
    text: "We prepare and submit your application and follow up until your offer letter arrives.",
  },
  {
    title: "EMGS student visa",
    text: "We guide you through the EMGS visa application, documents and medical check.",
  },
  {
    title: "Fly to Malaysia",
    text: "Accommodation, packing and a pre-departure briefing, so you land ready to start.",
  },
];

// TODO: replace with real testimonials (with the student's permission). Never invent names or quotes.
export const testimonials = [
  {
    quote: "[TODO: Add a real student testimonial here. Two or three sentences work best.]",
    name: "[Student name]",
    detail: "[University · Program · Intake]",
  },
  {
    quote: "[TODO: Add a real student testimonial here. Two or three sentences work best.]",
    name: "[Student name]",
    detail: "[University · Program · Intake]",
  },
  {
    quote: "[TODO: Add a real student testimonial here. Two or three sentences work best.]",
    name: "[Student name]",
    detail: "[University · Program · Intake]",
  },
];

export const faqs = [
  {
    q: "Do I need IELTS to study in Malaysia?",
    a: "Not always. Many Malaysian universities accept IELTS or a similar test, but some accept their own English test or proof that your previous education was in English. Requirements depend on the university and program level, and we'll tell you exactly what your chosen program needs.",
  },
  {
    q: "How much does it cost in total?",
    a: "It depends on the university, program and city. Your main costs are tuition fees, visa processing (EMGS) fees, accommodation, living expenses and air travel. During your consultation we give you a clear cost breakdown for each university on your shortlist.",
  },
  {
    q: "How long does the student visa take?",
    a: "EMGS visa processing usually takes several weeks once your offer letter and complete documents are submitted, and timing varies case by case. We recommend starting 3 to 4 months before your intake so there's no last-minute rush.",
  },
  {
    q: "Can I work part-time while studying?",
    a: "International students in Malaysia may be allowed to work part-time under specific conditions, usually during semester breaks and with limited hours, subject to current immigration rules and approval. We'll explain the rules that apply at the time you apply.",
  },
  {
    q: "When are the intakes?",
    a: "Malaysia has intakes almost every month, with the most between January and May, in July, and in September and October. Each university has its own months and they differ by program, so we'll match you to an intake that fits your timeline. Start 3 to 4 months before your intake to leave time for the EMGS student pass.",
  },
  {
    q: "Which documents do I need?",
    a: "Usually: a valid passport, academic certificates and transcripts (Matric, FSc / A-Levels and any degree), passport-size photos, and an English test result if you have one. Postgraduate applicants may also need a CV, statement of purpose and, for a PhD, a research proposal. Attested copies may be required, and we'll give you a personalised checklist.",
  },
];
