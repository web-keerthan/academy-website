// All page content lives here. Swap placeholder text and photos for real ones.
const u = (id: string, w = 800) => `https://images.unsplash.com/photo-${id}?w=${w}&q=70&auto=format&fit=crop`;

export const site = {
  name: "Pragya IAS Academy",
  phone: "+91 00000 00000",
  tel: "+910000000000",
  whatsapp: "910000000000",
  email: "admissions@pragyaias.in",
  address: "2nd Floor, 14 Residency Road, Bengaluru 560025",
  nav: ["Courses", "Test series", "Results", "Faculty", "Current affairs", "About"],
};

export const toppers = [
  { name: "Ananya Rao", rank: 37, year: 2025, service: "IAS", img: u("1494790108377-be9c29b29330", 500) },
  { name: "Karthik Menon", rank: 112, year: 2025, service: "IPS", img: u("1507003211169-0a1dd7228f2d", 500) },
  { name: "Divya Hegde", rank: 204, year: 2024, service: "IRS", img: u("1438761681033-6461ffad8d80", 500) },
  { name: "Rahul Shetty", rank: 58, year: 2024, service: "IAS", img: u("1500648767791-00dcc994a43e", 500) },
  { name: "Meera Iyer", rank: 311, year: 2023, service: "IFS", img: u("1580489944761-15a19d654956", 500) },
  { name: "Arjun Patil", rank: 149, year: 2023, service: "IPS", img: u("1472099645785-5658abf4ff4e", 500) },
];

export const stats = [
  { value: "128", label: "students selected for civil services since 2016" },
  { value: "4.9", label: "Google rating from 610 reviews" },
  { value: "30", label: "students at most in a batch" },
  { value: "9", label: "faculty who served in the IAS, IPS or IRS" },
];

export const courses = [
  { code: "FDN-27", name: "Foundation programme", who: "First attempt, Prelims to Interview", length: "12 months", mode: "Classroom or live online", starts: "2 Feb 2027", seats: "30", fee: "₹1,45,000", img: u("1524178232363-1fb2b075b655", 600) },
  { code: "WKD-27", name: "Weekend foundation", who: "Working professionals", length: "18 months", mode: "Sat and Sun, classroom or online", starts: "8 Feb 2027", seats: "40", fee: "₹1,20,000", img: u("1434030216411-0b793f4b4173", 600) },
  { code: "PTS-27", name: "Prelims test series", who: "Anyone appearing in 2027", length: "40 tests", mode: "At the centre or online", starts: "Any time", seats: "Open", fee: "₹9,500", img: u("1503676260728-1c00da094a0b", 600) },
  { code: "MAW-27", name: "Mains answer writing", who: "Prelims-qualified candidates", length: "16 weeks", mode: "Daily evaluated answers", starts: "15 Jun 2027", seats: "60", fee: "₹18,000", img: u("1513258496099-48168024aec0", 600) },
  { code: "OPT-27", name: "Optional subjects", who: "PSIR, Sociology or Geography", length: "5 months", mode: "Classroom or live online", starts: "1 Mar 2027", seats: "35", fee: "₹45,000", img: u("1481627834876-b7833e8f5570", 600) },
  { code: "INT-27", name: "Interview guidance", who: "Mains-qualified candidates", length: "6 weeks", mode: "Mock boards with retired officers", starts: "After Mains result", seats: "Open", fee: "Free for our students", img: u("1560250097-0b93528c311a", 600) },
];

export const audiences = [
  { title: "Starting after graduation", text: "A full-time plan from NCERT basics to the interview, with a mentor who reviews your progress every fortnight.", img: u("1522202176988-66273c2fd55f") },
  { title: "Preparing while working", text: "Weekend classes, recorded lectures, and a study plan built around a 9-to-6 job.", img: u("1434030216411-0b793f4b4173") },
  { title: "Trying again", text: "We read your last Mains copies with you, find where marks were lost, and rebuild from there.", img: u("1503676260728-1c00da094a0b") },
];

export const faculty = [
  { name: "R. Srinivasan", role: "Polity and Governance", note: "Retired IAS, 1991 batch", img: u("1560250097-0b93528c311a", 500) },
  { name: "Dr. Kavita Nair", role: "Economy", note: "Former IRS, 22 years", img: u("1573496359142-b8d87734a5a2", 500) },
  { name: "Vikram Desai", role: "History and Culture", note: "Teaching UPSC since 2008", img: u("1519085360753-af0119f7cbe7", 500) },
  { name: "Shalini Murthy", role: "Ethics and Essay", note: "Retired IPS, 1996 batch", img: u("1531123897727-8f129e1688ce", 500) },
];

// Timetable: each block spans rows [start, end) in 1-hour slots from 8 am.
export const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const slots = ["8 am", "9", "10", "11", "12 pm", "1", "2", "3", "4", "5", "6", "7"];
export const blocks = [
  ...[0, 1, 2, 3, 4].flatMap((d) => [
    { day: d, start: 1, end: 4, kind: "class", title: "Classroom lecture", text: "GS subject of the week, taught by the subject faculty." },
    { day: d, start: 5, end: 9, kind: "lib", title: "Supervised library", text: "Silent study with faculty on the floor for doubts." },
    { day: d, start: 9, end: 11, kind: "write", title: "Answer writing", text: "Two Mains questions, returned evaluated within 48 hours." },
  ]),
  { day: 5, start: 1, end: 4, kind: "test", title: "Full-length test", text: "Prelims or Mains paper under exam conditions." },
  { day: 5, start: 5, end: 7, kind: "class", title: "Test discussion", text: "Every question solved, with the traps explained." },
  { day: 6, start: 2, end: 3, kind: "mentor", title: "Mentor meeting", text: "One-to-one review of your week and plan for the next." },
];

export const quiz = {
  q: "Which of the following bodies is NOT mentioned in the Constitution of India?",
  options: ["Finance Commission", "NITI Aayog", "Election Commission", "Comptroller and Auditor General"],
  answer: 1,
  why: "NITI Aayog was set up in 2015 by an executive resolution of the Union Cabinet. The other three are constitutional bodies.",
};

export const testimonial = {
  quote: "My mentor read every answer I wrote for eight months. By Mains I knew exactly how an examiner would read my copy.",
  name: "Ananya Rao",
  detail: "AIR 37, CSE 2025. Foundation batch 2023",
  img: u("1494790108377-be9c29b29330", 900),
};

export const briefs = [
  { paper: "GS III", title: "Monsoon outlook and what it means for kharif output", mins: 4, img: u("1500382017468-9049fed747ef", 400) },
  { paper: "GS II", title: "Supreme Court on the Governor's role in passing state bills", mins: 6, img: u("1589829545856-d10d557cf95f", 400) },
  { paper: "GS I", title: "Why the Harappan sites at Rakhigarhi matter for UPSC", mins: 5, img: u("1524492412937-b28074a5d7da", 400) },
];

export const campus = [
  { img: u("1524178232363-1fb2b075b655", 1200), alt: "Lecture in our main classroom" },
  { img: u("1481627834876-b7833e8f5570"), alt: "Reference library" },
  { img: u("1427504494785-3a9ca7044f45"), alt: "Seminar hall" },
  { img: u("1513258496099-48168024aec0"), alt: "Silent study hall" },
];

export const faqs = [
  { q: "Can I attend a class before paying?", a: "Yes. Book a free demo class and sit in on any regular lecture of the current batch." },
  { q: "Do you teach in Hindi?", a: "Foundation and test series are available in English and Hindi medium." },
  { q: "Is there an online option?", a: "Every classroom lecture is streamed live and recorded. Online students get the same tests and mentor." },
  { q: "Do you offer scholarships?", a: "Up to 100% fee waiver based on our scholarship test, held on the first Sunday of every month." },
  { q: "What if I miss a class?", a: "Recordings are available in your student portal within two hours of the class ending." },
];

export const heroImg = u("1587474260584-136574528ed5", 1600);
