// Months (1–12) when most partner universities take new students. TODO: adjust to your partners.
export const INTAKE_MONTHS = [1, 5, 9];
// Skip intakes that are too close to apply for in time.
export const LEAD_TIME_MONTHS = 2;

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** Returns labels for the next `count` intakes, e.g. ["May 2027", "September 2027", "January 2028"]. */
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
