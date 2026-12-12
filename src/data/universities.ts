// TODO: replace these placeholder entries with your real partner universities.
// Don't list a university as a partner unless you have an agreement with it.
export type University = {
  id: string;
  name: string;
  city: string;
  /** Optional logo path, e.g. "/universities/xyz.webp" (WebP/AVIF, ~128x128). Falls back to initials. */
  logo?: string;
  popularPrograms: string[];
  feeRange: string;
  intakes: string;
};

export const universities: University[] = [
  {
    id: "uni-1",
    name: "[Partner University 1]",
    city: "Kuala Lumpur",
    popularPrograms: ["Computer Science", "Business Management", "Accounting & Finance"],
    feeRange: "[RM __ – RM __ per year]",
    intakes: "[January · May · September]",
  },
  {
    id: "uni-2",
    name: "[Partner University 2]",
    city: "Selangor",
    popularPrograms: ["Software Engineering", "Data Science", "Mechanical Engineering"],
    feeRange: "[RM __ – RM __ per year]",
    intakes: "[February · July · October]",
  },
  {
    id: "uni-3",
    name: "[Partner University 3]",
    city: "Cyberjaya",
    popularPrograms: ["Information Technology", "Cyber Security", "MBA"],
    feeRange: "[RM __ – RM __ per year]",
    intakes: "[January · May · September]",
  },
  {
    id: "uni-4",
    name: "[Partner University 4]",
    city: "Penang",
    popularPrograms: ["Electrical Engineering", "Pharmacy", "Biotechnology"],
    feeRange: "[RM __ – RM __ per year]",
    intakes: "[February · September]",
  },
  {
    id: "uni-5",
    name: "[Partner University 5]",
    city: "Johor Bahru",
    popularPrograms: ["Civil Engineering", "Architecture", "Business Analytics"],
    feeRange: "[RM __ – RM __ per year]",
    intakes: "[January · May · September]",
  },
  {
    id: "uni-6",
    name: "[Partner University 6]",
    city: "Putrajaya",
    popularPrograms: ["Hospitality Management", "Marketing", "Mass Communication"],
    feeRange: "[RM __ – RM __ per year]",
    intakes: "[March · August]",
  },
  {
    id: "uni-7",
    name: "[Partner University 7]",
    city: "Melaka",
    popularPrograms: ["Medicine (MBBS)", "Nursing", "Psychology"],
    feeRange: "[RM __ – RM __ per year]",
    intakes: "[September]",
  },
  {
    id: "uni-8",
    name: "[Partner University 8]",
    city: "Kuching",
    popularPrograms: ["Petroleum Engineering", "Environmental Science", "Finance"],
    feeRange: "[RM __ – RM __ per year]",
    intakes: "[February · July]",
  },
];
