// Typical requirements only. They vary by university and program, so confirm before quoting to a student.
export type Program = {
  id: string;
  label: string;
  summary: string;
  requirements: string[];
  duration: string;
  intakes: string;
  english: string;
};

export const programs: Program[] = [
  {
    id: "foundation",
    label: "Foundation",
    summary: "A one-year pathway that prepares you for a Bachelor's degree at the same university.",
    requirements: ["Matric or O-Levels", "Minimum marks or credits set by each university"],
    duration: "About 1 year",
    intakes: "January · May · September (varies)",
    english: "IELTS or the university's own English test, if required",
  },
  {
    id: "diploma",
    label: "Diploma",
    summary: "A practical, career-focused qualification. Many diplomas let you join a Bachelor's in year 2.",
    requirements: ["Matric or O-Levels", "Some programs ask for specific subjects (e.g. Maths)"],
    duration: "2 to 3 years",
    intakes: "January · May · September (varies)",
    english: "IELTS or equivalent, if required",
  },
  {
    id: "bachelors",
    label: "Bachelor's",
    summary: "Undergraduate degrees in business, computing, engineering, medicine and more.",
    requirements: ["FSc / ICS / I.Com, A-Levels, or a completed Foundation", "Subject requirements depend on the program"],
    duration: "3 to 4 years",
    intakes: "February · July · September (varies)",
    english: "IELTS (or equivalent) at the level your program asks for",
  },
  {
    id: "masters",
    label: "Master's",
    summary: "Taught or research Master's programs to specialise and boost your career.",
    requirements: ["Bachelor's degree in a related field", "Minimum CGPA set by each university"],
    duration: "1 to 2 years",
    intakes: "Several intakes a year (varies)",
    english: "IELTS or equivalent, if required",
  },
  {
    id: "phd",
    label: "PhD",
    summary: "Research degrees with a supervisor in your field.",
    requirements: ["Master's degree in a related field", "Research proposal", "Supervisor acceptance (often required)"],
    duration: "3 to 4 years",
    intakes: "Flexible, often year-round",
    english: "IELTS or equivalent, if required",
  },
];

export const programLevelOptions = [
  ...programs.map((p) => ({ value: p.id, label: p.label })),
  { value: "not-sure", label: "Not sure yet" },
];
