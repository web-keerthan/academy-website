// All page content lives here.
// Facts below come from the academy's Google Maps listing (address, phone, hours, rating)
// and its Google reviews (exams covered). Anything marked TODO still needs the real details.
const u = (id: string, w = 800) => `https://images.unsplash.com/photo-${id}?w=${w}&q=70&auto=format&fit=crop`;

export const site = {
  name: "Dhiksha IAS Academy",
  short: "Dhiksha",
  area: "IAS Academy, Tambaram",
  phone: "+91 95007 26706",
  tel: "+919500726706",
  whatsapp: "919500726706", // TODO: confirm this number is on WhatsApp
  email: "", // TODO: add the academy's email address
  address: "02, Railway Station Road, near Bus Stop, East Tambaram, Tambaram Sanatorium, Chennai 600047",
  mapUrl: "https://maps.app.goo.gl/gVgjgJju1puVExVDA",
  hours: "Open 7 am to 9 pm Monday to Saturday, and 9 am to 9 pm on Sunday",
  rating: "4.9",
  reviews: 45,
};

// Exams shown on the photo wall in the hero. TODO: swap the stock photos for real ones.
export const exams = [
  { short: "TNPSC", name: "Group 1", text: "Deputy Collector, DSP and other Group 1 posts", img: u("1524178232363-1fb2b075b655", 500) },
  { short: "TNPSC", name: "Group 2 / 2A", text: "Interview and non-interview posts", img: u("1481627834876-b7833e8f5570", 500) },
  { short: "UPSC", name: "Civil Services", text: "IAS, IPS and other central services", img: u("1503676260728-1c00da094a0b", 500) },
  { short: "TNUSRB", name: "Police", text: "Tamil Nadu police recruitment", img: u("1513258496099-48168024aec0", 500) },
  { short: "BANK", name: "Banking", text: "Bank PO and clerk exams", img: u("1427504494785-3a9ca7044f45", 500) },
  { short: "RRB", name: "Railway", text: "Railway recruitment exams", img: u("1434030216411-0b793f4b4173", 500) },
];

export const stats = [
  { value: site.rating, label: `Google rating from ${site.reviews} student reviews` },
  { value: "7", label: "exam courses, from TNPSC to defence" },
  { value: "7", label: "days a week, the academy is open" },
  { value: "7 am", label: "doors open, Monday to Saturday" },
];

// TODO: fill in duration, start date, seats and fee for each course.
const ask = "Ask us";
export const courses = [
  { code: "TNPSC-G1", name: "TNPSC Group 1", who: "Deputy Collector, DSP and other Group 1 posts", length: ask, mode: "Classroom, East Tambaram", starts: ask, seats: ask, fee: "Call for fee", img: u("1524178232363-1fb2b075b655", 600) },
  { code: "TNPSC-G2", name: "TNPSC Group 2 / 2A", who: "Group 2 interview and non-interview posts", length: ask, mode: "Classroom, East Tambaram", starts: ask, seats: ask, fee: "Call for fee", img: u("1434030216411-0b793f4b4173", 600) },
  { code: "UPSC-CSE", name: "UPSC Civil Services", who: "IAS, IPS and other central services", length: ask, mode: "Classroom, East Tambaram", starts: ask, seats: ask, fee: "Call for fee", img: u("1503676260728-1c00da094a0b", 600) },
  { code: "TNUSRB", name: "TNUSRB Police", who: "Tamil Nadu police recruitment exams", length: ask, mode: "Classroom, East Tambaram", starts: ask, seats: ask, fee: "Call for fee", img: u("1513258496099-48168024aec0", 600) },
  { code: "BANK", name: "Banking", who: "Bank PO and clerk exams", length: ask, mode: "Classroom, East Tambaram", starts: ask, seats: ask, fee: "Call for fee", img: u("1481627834876-b7833e8f5570", 600) },
  { code: "RRB", name: "Railway", who: "Railway recruitment (RRB) exams", length: ask, mode: "Classroom, East Tambaram", starts: ask, seats: ask, fee: "Call for fee", img: u("1427504494785-3a9ca7044f45", 600) },
  { code: "DEF-CDS", name: "Defence (CDS)", who: "Combined Defence Services and other defence exams", length: ask, mode: "Classroom, East Tambaram", starts: ask, seats: ask, fee: "Call for fee", img: u("1560250097-0b93528c311a", 600) },
];

export const audiences = [
  { title: "Starting after college", text: "Begin from the basics with clear explanations, updated study material and regular mock tests to track your progress.", img: u("1522202176988-66273c2fd55f") },
  { title: "Aiming for a state government job", text: "Focused preparation for TNPSC, TNUSRB, banking and railway exams, with doubt-clearing sessions whenever you get stuck.", img: u("1434030216411-0b793f4b4173") },
  { title: "Taking another attempt", text: "Individual attention from faculty to find where you lost marks last time and fix it before the next exam.", img: u("1503676260728-1c00da094a0b") },
];

// TODO: add real faculty (name, subject, background, photo), then put <Faculty /> back in src/pages/index.astro.
export const faculty: { name: string; role: string; note: string; img: string }[] = [];

// Sample week. TODO: replace with a real batch timetable.
export const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const slots = ["8 am", "9", "10", "11", "12 pm", "1", "2", "3", "4", "5", "6", "7"];
export const blocks = [
  ...[0, 1, 2, 3, 4].flatMap((d) => [
    { day: d, start: 1, end: 4, kind: "class", title: "Classroom lecture", text: "The syllabus topic of the week, taught by the subject faculty." },
    { day: d, start: 5, end: 9, kind: "lib", title: "Self-study", text: "Study at the academy with the updated study material." },
    { day: d, start: 9, end: 11, kind: "write", title: "Doubt clearing", text: "Bring your questions from the day to the faculty." },
  ]),
  { day: 5, start: 1, end: 4, kind: "test", title: "Mock test", text: "A full-length paper under exam conditions." },
  { day: 5, start: 5, end: 7, kind: "class", title: "Test discussion", text: "Every question solved, with the traps explained." },
  { day: 6, start: 2, end: 3, kind: "mentor", title: "One-to-one guidance", text: "Review your week with a faculty member and plan the next." },
];

export const quiz = {
  q: "Which of the following bodies is NOT mentioned in the Constitution of India?",
  options: ["Finance Commission", "NITI Aayog", "Election Commission", "Comptroller and Auditor General"],
  answer: 1,
  why: "NITI Aayog was set up in 2015 by an executive resolution of the Union Cabinet. The other three are constitutional bodies.",
};

// A real Google review of the academy (first sentence quoted as written).
export const testimonial = {
  quote: "Joining this academy was one of the best decisions in my preparation journey.",
  name: "Student who cleared the CDS exam",
  detail: "From a Google review of Dhiksha IAS Academy",
  img: u("1481627834876-b7833e8f5570", 900),
};

export const briefs = [
  { paper: "TNPSC / GS III", title: "Monsoon outlook and what it means for kharif output", mins: 4, img: u("1500382017468-9049fed747ef", 400) },
  { paper: "TNPSC / GS II", title: "Supreme Court on the Governor's role in passing state bills", mins: 6, img: u("1589829545856-d10d557cf95f", 400) },
  { paper: "TNPSC / GS I", title: "Keezhadi excavations and why they matter for Tamil Nadu history", mins: 5, img: u("1524492412937-b28074a5d7da", 400) },
];

// TODO: replace with real photos of the academy.
export const campus = [
  { img: u("1524178232363-1fb2b075b655", 1200), alt: "Classroom" },
  { img: u("1481627834876-b7833e8f5570"), alt: "Study material" },
  { img: u("1427504494785-3a9ca7044f45"), alt: "Mock tests" },
  { img: u("1513258496099-48168024aec0"), alt: "Self-study" },
];

export const faqs = [
  { q: "Which exams do you coach for?", a: "TNPSC Group 1 and Group 2 / 2A, UPSC Civil Services, TNUSRB police, banking, railway and defence exams such as CDS." },
  { q: "Where is the academy?", a: `${site.address}. It is on Railway Station Road, next to the bus stop.` },
  { q: "What are your timings?", a: `${site.hours}.` },
  { q: "Can I visit before joining?", a: `Yes. Drop in during opening hours or call ${site.phone} to talk to us first.` },
  { q: "How do I find out about fees and the next batch?", a: `Call ${site.phone} or fill in the form on this page and we will call you back.` },
];
