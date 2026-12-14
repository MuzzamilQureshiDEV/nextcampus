export type IntakeLevel = "high" | "medium" | "limited";

/** How many Malaysian universities take new students in each month (index 0 = January). */
export const INTAKE_AVAILABILITY: IntakeLevel[] = [
  "high", // Jan
  "high", // Feb
  "high", // Mar
  "high", // Apr
  "high", // May
  "medium", // Jun
  "high", // Jul
  "medium", // Aug
  "high", // Sep
  "high", // Oct
  "limited", // Nov
  "limited", // Dec
];

/** Months (1–12) with high intake availability. */
export const INTAKE_MONTHS = INTAKE_AVAILABILITY.flatMap((l, i) => (l === "high" ? [i + 1] : []));

/** Start applications and documents 3–4 months before the intake, to leave time for EMGS student pass processing. */
export const LEAD_TIME_MONTHS = 3;

/** Common intake months at popular Malaysian universities. */
export const universityIntakes = [
  { name: "Taylor's University", intakes: "Feb, Apr, Sep" },
  { name: "Sunway University", intakes: "Feb, May, Sep" },
  { name: "APU", intakes: "Multiple" },
  { name: "UCSI University", intakes: "Jan, May, Sep" },
  { name: "Monash Malaysia", intakes: "Feb, Jul, Oct" },
  { name: "Lincoln University College", intakes: "Mar, Jul, Nov" },
  { name: "City University Malaysia", intakes: "Jan/Feb, May/Jun, Sep/Oct" },
  { name: "UNITAR", intakes: "Jan, May, Sep" },
  { name: "Universiti Malaya", intakes: "Mar, Oct" },
  { name: "UTM", intakes: "Feb, Sep" },
];

/** When students usually apply, and which intake they're aiming for. */
export const applicationSeasons = [
  { period: "January – March", target: "February / March intakes" },
  { period: "April – June", target: "May / June / July intakes" },
  { period: "July – September", target: "September / October intakes" },
  { period: "October – December", target: "January / February intakes of the next year" },
];

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** Returns labels for the next `count` high-availability intakes, e.g. ["March 2027", "April 2027", ...]. */
export function nextIntakes(count = 3, from = new Date()): string[] {
  const out: string[] = [];
  let y = from.getFullYear();
  let mIdx = from.getMonth() + LEAD_TIME_MONTHS; // 0-based
  y += Math.floor(mIdx / 12);
  mIdx %= 12;
  for (let guard = 0; out.length < count && guard < 48; guard++) {
    if (INTAKE_MONTHS.includes(mIdx + 1)) out.push(`${MONTHS[mIdx]} ${y}`);
    mIdx++;
    if (mIdx === 12) {
      mIdx = 0;
      y++;
    }
  }
  return out;
}
