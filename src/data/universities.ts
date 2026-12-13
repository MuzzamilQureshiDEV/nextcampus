// Partner universities. Logos live in public/universities/.
// TODO: confirm fee ranges and intakes with each university before relying on them. They change every year.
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
    id: "mahsa",
    name: "MAHSA University",
    city: "Bandar Saujana Putra, Selangor",
    logo: "/universities/mahsa.webp",
    popularPrograms: ["Medicine (MBBS)", "Dentistry", "Pharmacy", "Nursing"],
    feeRange: "approx. RM 20,000 – RM 60,000 per year",
    intakes: "February · July · September",
  },
  {
    id: "apu",
    name: "Asia Pacific University (APU)",
    city: "Kuala Lumpur",
    logo: "/universities/apu.webp",
    popularPrograms: ["Computer Science", "Software Engineering", "Cyber Security", "Business"],
    feeRange: "approx. RM 25,000 – RM 35,000 per year",
    intakes: "January · March · May · July · September",
  },
  {
    id: "curtin",
    name: "Curtin University Malaysia",
    city: "Miri, Sarawak",
    logo: "/universities/curtin.webp",
    popularPrograms: ["Engineering", "Petroleum Engineering", "Business", "Information Technology"],
    feeRange: "approx. RM 30,000 – RM 45,000 per year",
    intakes: "February · July",
  },
  {
    id: "heriot-watt",
    name: "Heriot-Watt University Malaysia",
    city: "Putrajaya",
    logo: "/universities/heriot-watt.webp",
    popularPrograms: ["Engineering", "Actuarial Science", "Business", "Computer Science"],
    feeRange: "approx. RM 40,000 – RM 50,000 per year",
    intakes: "January · May · September",
  },
  {
    id: "monash",
    name: "Monash University Malaysia",
    city: "Bandar Sunway, Selangor",
    logo: "/universities/monash.webp",
    popularPrograms: ["Medicine", "Engineering", "Pharmacy", "Business", "IT"],
    feeRange: "approx. RM 45,000 – RM 60,000 per year",
    intakes: "February · July · October",
  },
  {
    id: "manipal",
    name: "Manipal International University",
    city: "Nilai, Negeri Sembilan",
    logo: "/universities/manipal.webp",
    popularPrograms: ["Engineering", "Business", "Biotechnology", "IT"],
    feeRange: "approx. RM 20,000 – RM 30,000 per year",
    intakes: "March · September",
  },
  {
    id: "segi",
    name: "SEGi University",
    city: "Kota Damansara, Selangor",
    logo: "/universities/segi.webp",
    popularPrograms: ["Medicine", "Dentistry", "Engineering", "Business"],
    feeRange: "approx. RM 15,000 – RM 30,000 per year",
    intakes: "January · April · July · September",
  },
  {
    id: "swinburne",
    name: "Swinburne University of Technology Sarawak",
    city: "Kuching, Sarawak",
    logo: "/universities/swinburne.webp",
    popularPrograms: ["Engineering", "Computer Science", "Business", "Design"],
    feeRange: "approx. RM 30,000 – RM 40,000 per year",
    intakes: "February · September",
  },
  {
    id: "ucsi",
    name: "UCSI University",
    city: "Kuala Lumpur",
    logo: "/universities/ucsi.webp",
    popularPrograms: ["Medicine", "Pharmacy", "Engineering", "Business", "Music"],
    feeRange: "approx. RM 25,000 – RM 40,000 per year",
    intakes: "January · May · September",
  },
  {
    id: "southampton",
    name: "University of Southampton Malaysia",
    city: "Iskandar Puteri, Johor",
    logo: "/universities/southampton.webp",
    popularPrograms: ["Mechanical Engineering", "Electrical Engineering", "Computer Science", "Business"],
    feeRange: "approx. RM 60,000 – RM 75,000 per year",
    intakes: "September",
  },
  {
    id: "uow-kdu",
    name: "UOW Malaysia KDU",
    city: "Shah Alam, Selangor",
    logo: "/universities/uow-kdu.webp",
    popularPrograms: ["Business", "Information Technology", "Hospitality", "Mass Communication"],
    feeRange: "approx. RM 25,000 – RM 35,000 per year",
    intakes: "January · May · September",
  },
  {
    id: "inti",
    name: "INTI International University & Colleges",
    city: "Nilai, Negeri Sembilan",
    logo: "/universities/inti.webp",
    popularPrograms: ["Business", "Engineering", "Computing", "American Degree Transfer"],
    feeRange: "approx. RM 20,000 – RM 35,000 per year",
    intakes: "January · April · August",
  },
  {
    id: "lincoln",
    name: "Lincoln University College",
    city: "Petaling Jaya, Selangor",
    logo: "/universities/lincoln.webp",
    popularPrograms: ["Medicine", "Nursing", "Pharmacy", "Business"],
    feeRange: "approx. RM 15,000 – RM 25,000 per year",
    intakes: "January · May · September",
  },
  {
    id: "lsbf",
    name: "LSBF College",
    city: "Kuala Lumpur",
    logo: "/universities/lsbf.webp",
    popularPrograms: ["ACCA", "Accounting & Finance", "Business Management"],
    feeRange: "approx. RM 15,000 – RM 30,000 per year",
    intakes: "January · May · September",
  },
  {
    id: "sunway-university",
    name: "Sunway University",
    city: "Bandar Sunway, Selangor",
    logo: "/universities/sunway-university.webp",
    popularPrograms: ["Business", "Computing", "Psychology", "Hospitality"],
    feeRange: "approx. RM 35,000 – RM 50,000 per year",
    intakes: "January · March · August",
  },
  {
    id: "sunway-college",
    name: "Sunway College",
    city: "Bandar Sunway, Selangor",
    logo: "/universities/sunway-college.webp",
    popularPrograms: ["Foundation", "A-Levels", "ACCA", "Diplomas"],
    feeRange: "approx. RM 15,000 – RM 30,000 per year",
    intakes: "January · March · August",
  },
];
