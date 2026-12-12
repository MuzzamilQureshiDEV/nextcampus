// Content for the About page (/about). Edit freely, no component changes needed.

export type Leader = {
  name: string;
  role: string;
  /** Optional photo, e.g. "/team/muzzamil.webp" (square, ~400×400 WebP). Falls back to initials. */
  photo?: string;
  bio: string;
};

// TODO: replace each bio with real background (education, years of experience, time in Malaysia).
export const leaders: Leader[] = [
  {
    name: "Muzzamil A Qureshi",
    role: "Founder & Leading Partner",
    bio: "[TODO: Add Muzzamil's background here, e.g. education, experience in international admissions and connection to Malaysia. Two or three sentences.]",
  },
  {
    name: "Syed Mehdi Nisar",
    role: "Founder & Leading Partner",
    bio: "[TODO: Add Syed Mehdi's background here, e.g. education, experience in international admissions and connection to Malaysia. Two or three sentences.]",
  },
];

export const aboutSections = [
  {
    eyebrow: "University partnerships",
    title: "Strong partnerships with Malaysian universities",
    paragraphs: [
      "We work directly with universities across Malaysia, so we know their programs, entry requirements, fees and intakes first-hand. That means the advice you get is current and specific to your profile, not generic.",
      "Our consultation is free. We help you choose the right university and program, prepare and submit a complete application, and stay on it until your offer letter arrives. After that, we guide you through the EMGS student visa process step by step.",
    ],
  },
  {
    eyebrow: "Student representation",
    title: "Your voice with the university",
    paragraphs: [
      "We represent Pakistani students to the international offices of our partner universities. When a question comes up about your application, documents or arrival, we follow it up for you, so you are never left waiting without an answer.",
      "Our support doesn't stop at the visa. We help with accommodation and pre-departure planning, and we stay in touch once you've started, so moving to a new country feels manageable.",
    ],
  },
  {
    eyebrow: "Our commitment",
    title: "Committed to your academic success",
    paragraphs: [
      "Whatever you want to study, from a Foundation year after Matric to a PhD, our goal is the same: to get you into the right program at the right university, and to set you up to succeed there.",
      "We give honest advice, even when the answer is “not this intake” or “not this university”. Families trust us with an important decision, and we take that seriously.",
    ],
  },
];

export const values = [
  { title: "Honest advice", text: "We recommend what fits your profile and budget, not what's easiest for us." },
  { title: "One team, start to finish", text: "The same people handle your consultation, application, visa and arrival." },
  { title: "Malaysia, only", text: "We focus on one country, so we know its universities and processes in depth." },
];
