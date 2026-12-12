// Content for the Services page (/services). Edit freely, no component changes needed.
import {
  BadgeCheck,
  BedDouble,
  ClipboardCheck,
  FileText,
  LineChart,
  PlaneTakeoff,
  type LucideIcon,
} from "lucide-react";

export type ServiceDetail = {
  icon: LucideIcon;
  title: string;
  text: string;
  points: string[];
};

export const serviceDetails: ServiceDetail[] = [
  {
    icon: ClipboardCheck,
    title: "Assessment",
    text: "Every plan starts with understanding you. We look at your academic record, your study background (Matric, FSc, A-Levels or a degree), your interests and your budget, then recommend courses where you can genuinely succeed.",
    points: ["Review of grades and qualifications", "Course and career matching", "Honest advice on where you can get in"],
  },
  {
    icon: FileText,
    title: "Application",
    text: "We handle your university applications from start to finish, including scholarship applications where you qualify. Each university asks for something slightly different, so we put together the right documents for every course and check that nothing is missing.",
    points: ["Document checklist for each university", "Scholarship applications where eligible", "Follow-up until your offer letter arrives"],
  },
  {
    icon: BedDouble,
    title: "Accommodation",
    text: "We suggest housing options that suit your budget and campus, whether that's university halls or private accommodation nearby, and walk you through the booking process so you have a place ready before you fly.",
    points: ["On-campus and nearby options", "Help with the booking process", "Settled before you arrive"],
  },
  {
    icon: BadgeCheck,
    title: "Visa",
    text: "Malaysian student visas are processed through EMGS. We explain the current requirements, prepare your documents with you and guide you through each stage, including the medical check, so there are no surprises.",
    points: ["Up-to-date EMGS requirements", "Document preparation and review", "Guidance at every stage"],
  },
  {
    icon: PlaneTakeoff,
    title: "Travel arrangements",
    text: "Once your visa is approved, we help you plan the journey: booking your flight and arranging for you to be met at the airport when you land in Malaysia.",
    points: ["Flight booking help", "Airport pickup on arrival", "Pre-departure briefing"],
  },
  {
    icon: LineChart,
    title: "Progress reports",
    text: "Studying abroad is a family decision. We stay in touch with the university on behalf of parents and keep you updated, so everyone knows how things are going at every step.",
    points: ["Regular updates for parents", "Liaison with the university", "Support after you start"],
  },
];
