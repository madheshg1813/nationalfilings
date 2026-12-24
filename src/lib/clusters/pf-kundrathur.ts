import type { LicencePageData } from "../licences/types";
import { pfEsiAreaPage } from "./area-pages/pf-esi";
import { card, faq, labelled, mistake } from "./area-pages/kit";

const base = pfEsiAreaPage({
  id: "P6-A1",
  area: "Kundrathur",
  kicker: "Kundrathur, Chennai 600069",
  sub: "Hiring in Kundrathur? Bring your salary list to our office. We'll tell you whether PF and ESI apply, register you and file each month.",
});

/**
 * P6-A1 · PF and ESI Consultant in Kundrathur (/chennai/pf-esi-consultant-in-kundrathur).
 * Written by hand for the town our office is in, so it shares only the page design with the other area pages.
 * Local facts used on the Kundrathur pages (checked 2026-12-24): Kundrathur is the taluk headquarters, in Kancheepuram
 * district, run by Kundrathur Municipality; it has a Sub-Registrar office; the Thirumudivakkam industrial estate is
 * about 3 km away. Legal facts are the ones listed in area-pages/pf-esi.ts.
 */
export const pfEsiKundrathurPage: LicencePageData = {
  ...base,
  meta: {
    ...base.meta,
    description: "PF and ESI consultant in Kundrathur for workshops, contractors, schools and shops. We check if you are covered, register staff and file every month.",
  },
  benefitsSection: {
    title: "Why Kundrathur employers hand over PF and ESI",
    lead: "The work is small each month, but it never stops, and one missed date costs more than doing it on time.",
    cta: {
      title: "Not sure if you are covered?",
      sub: "Tell us how many people you pay, including part-time and contract workers.",
      message: "Hi National Filings, I have employees in Kundrathur. Do I need PF and ESI?",
    },
  },
  benefits: [
    card("ClipboardCheck", "A clear yes or no", "We count your staff the way the rules do and tell you what applies."),
    card("FileCheck2", "Codes ready for tenders", "Factories and builders often ask for PF and ESI numbers before giving work."),
    card("CalendarCheck", "Filed before the 15th", "You send the salary list, and we do both returns."),
    card("Stethoscope", "Workers can use ESI", "They get their number and know how to use it when someone falls ill."),
    card("UserCheck", "New joiners added correctly", "We link the old PF number and avoid creating a second one."),
    card("Mail", "Someone to read the notice", "Bring it to our office before the reply date."),
  ],
  applicantsSection: {
    title: "Employers we help in and around Kundrathur",
    lead: "Hiring here is often by word of mouth, with people joining and leaving through the year.",
  },
  applicants: [
    card("Factory", "Machine shops", "Units supplying the Thirumudivakkam and Sriperumbudur factories."),
    card("HardHat", "Labour contractors", "Teams sent to factories, sites and warehouses."),
    card("GraduationCap", "Schools and play schools", "Teachers, helpers and van drivers."),
    card("Stethoscope", "Clinics and scan centres", "Nurses, technicians and reception staff."),
    card("Store", "Textile and grocery stores", "Shops that now have more than one counter."),
    card("Truck", "Transport owners", "Drivers, cleaners and loading staff."),
  ],
  highlights: {
    eyebrow: "Do the count",
    title: "PF and ESI by staff size, for Kundrathur employers",
    lead: "Count everyone you pay, not only the people on a salary slip.",
    items: [
      labelled("Users", "Fewer than 10", "Usually voluntary", "You can still offer PF if you want to keep good people."),
      labelled("Stethoscope", "10 or more", "ESI generally applies", "It covers staff earning up to ₹21,000 a month in notified areas. We check your address.", true),
      labelled("Coins", "20 or more", "PF is compulsory", "It normally stays in force even if the number drops later."),
      labelled("HardHat", "Contract workers", "Check who is responsible", "If a contractor doesn't pay, the main employer can be asked to."),
    ],
  },
  documentsSection: {
    title: "What Kundrathur employers need to send us",
    lead: "A handwritten salary register is enough to begin with.",
  },
  documents: [
    { icon: "Building2", title: "Once, to register", items: ["PAN of the business", "GST or Udyam certificate, or company papers", "Address proof", "Cancelled cheque"], hint: "Registered a company recently? It may already have PF and ESI codes that nobody has used." },
    { icon: "IdCard", title: "For each worker", items: ["Aadhaar, PAN and bank details", "Joining date and pay", "Family details for ESI"], hint: "Workers from other states need the name and birth date exactly as printed on their Aadhaar." },
    { icon: "CalendarCheck", title: "Every month", items: ["Salary list with days worked", "Names of people who joined or left"], hint: "Send it by the 5th and we have time to ask questions." },
  ],
  documentsNote: {
    title: "Worker doesn't know the old PF number?",
    sub: "Aadhaar and phone details are often enough to trace it.",
    message: "Hi National Filings, one of my workers doesn't know their old PF number. Can you help trace it?",
  },
  processSection: {
    title: "From first hire to monthly filing in Kundrathur",
    lead: "Registration is online. After that, it is a short monthly routine between you and us.",
    cta: {
      title: "Show us last month's salary list",
      sub: "It tells us almost everything we need to know in ten minutes.",
      message: "Hi National Filings, I'd like to bring my salary list to your Kundrathur office for PF and ESI.",
    },
  },
  steps: [
    { title: "Count and check", time: "First visit", sub: "Who counts, what you pay them, and whether PF, ESI or both apply." },
    { title: "Fix the salary structure", time: "Before filing", sub: "Basic pay and allowances checked against the current meaning of wages." },
    { title: "Register", time: "A few working days", sub: "Applied for online once the papers are complete." },
    { title: "Add your people", time: "Next", sub: "Each worker gets or links a PF number and an ESI number." },
    { title: "File", time: "By the 15th", sub: "You pay the challans and we send you the receipts." },
  ],
  processNote: "How fast codes are issued depends on EPFO and ESIC.",
  mistakesSection: {
    title: "PF and ESI slips at Kundrathur workplaces",
    lead: "Most start with a worker nobody thought to count.",
  },
  mistakes: [
    mistake("Users", "Daily-wage helpers left out", "They can count towards the 10 and 20 limits, so cover may have started earlier than you think.", "We go through your wage register for the past months."),
    mistake("HardHat", "Trusting the contractor's word", "You find out during an inspection that the contributions were never paid.", "We ask for the contractor's monthly challans and check your workers are on them."),
    mistake("Calculator", "Basic pay kept very low", "The definition of wages changed in November 2025, and old salary splits may no longer work.", "We rework the split and show you the monthly cost."),
    mistake("UserCheck", "Leavers never closed", "Without a leaving date, the worker's PF withdrawal gets stuck and they come back to you.", "We mark the leaving date in that month's return."),
  ],
  costSection: {
    ...base.costSection,
    title: "PF and ESI charges for a Kundrathur business",
    lead: "Registering is free with both departments. You pay us for the setup and then a monthly fee that depends on the number of staff.",
  },
  compliance: undefined,
  reasonsTitle: "Why Kundrathur employers choose us for PF and ESI",
  reasons: [
    card("MapPinned", "Drop in with the register", "Our office is in Karaima Nagar, open till 7 pm."),
    card("Layers", "Payroll, GST and tax together", "One office for the monthly dates that matter."),
    card("MessageCircle", "Receipts on WhatsApp", "You always have proof of payment to show a client."),
  ],
  faqTitle: "PF and ESI: what Kundrathur employers ask",
  faqs: [
    faq("Can I bring my wage register to your office?", "Yes. Many small employers keep one by hand. We're in Karaima Nagar, Kundrathur, open Monday to Saturday, 9 am to 7 pm."),
    faq("Will you deal with my workers directly?", "If you want. We can collect their Aadhaar and family details on WhatsApp and help them activate their PF account."),
    faq("Do you handle both PF and ESI, or only one?", "Both. One salary list from you is used for the two returns, so the figures always agree."),
    faq("What does your team send me every month?", "The amounts to pay, the challans, and the receipts after payment. Keep them together, because clients and inspectors ask for them."),
    faq("I have 12 workers in my Kundrathur workshop. What applies?", "ESI generally applies from 10 employees in notified areas, for those earning up to ₹21,000 a month. PF becomes compulsory at 20, and you can join earlier if you wish."),
    faq("Do trainees and part-time workers count?", "Part-time workers normally do. Trainees depend on the arrangement: apprentices under the Apprentices Act are treated differently from new staff who are simply called trainees."),
    faq("My staff would rather have the money in hand. Can they say no to PF?", "Mostly not. Once your business is covered, eligible employees have to be enrolled. The limit for compulsory cover rose from ₹15,000 to ₹25,000 a month on 17 September 2026, so more of your staff may now be included. New joiners above it who were never PF members can usually stay out."),
    faq("How much will PF and ESI add to my wage bill?", "As an employer you usually pay 12% of wages for PF plus small charges, and 3.25% for ESI. Your workers' own share, 12% and 0.75%, comes out of their pay."),
    faq("I missed the last few months. Will I be fined?", "Interest is added for late payment, and damages can be charged as well. Paying before a notice arrives limits both, so bring your records soon."),
    faq("My company got PF and ESI codes when it was registered. Must I file now?", "Not always, if you have no eligible staff yet. We check the status of the codes so nothing is assumed against you, and start filing when cover begins."),
  ],
  final: {
    title: "Get PF and ESI sorted for your Kundrathur staff",
    sub: "Tell us how many people you employ and what you pay. We'll tell you what applies and what it costs.",
    message: "Hi National Filings, I need PF and ESI help for my business in Kundrathur.",
  },
};
