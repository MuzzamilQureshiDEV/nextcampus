export type Stat = { label: string; value: number; suffix?: string };

export const stats: Stat[] = [
  { label: "Students guided", value: 676, suffix: "+" },
  { label: "Partner universities", value: 15, suffix: "+" },
  { label: "Visa application support", value: 100, suffix: "%" }, // TODO: confirm or replace
  { label: "Years of experience", value: 12, suffix: "+" },
];
