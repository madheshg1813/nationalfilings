import type { LicencePageData } from "../../licences/types";
import { heroTrustPoints } from "@/lib/proof";
import { PF_ESI_SERVICE, nearbyAreas } from "../shared";
import { type AreaInput, areaIndex, fitDescription, fitTitle, isOfficeArea, pick, vary } from "./kit";

/**
 * Generic PF and ESI consultant page for one area (P6-A1 to P6-A12). Covers every kind of employer. No niche audience.
 *
 * Facts (same as the PF & ESI pillar, src/lib/pf-esi.ts, and the registration page, clusters/pf-esi-registration.ts):
 * - PF: establishments with 20 or more employees, voluntary below that. ESI: generally 10 or more employees in notified areas,
 *   covering employees earning up to ₹21,000 a month (₹25,000 for persons with disabilities).
 * - Contributions: PF usually 12% employee + 12% employer (part to the pension scheme); ESI 3.25% employer + 0.75% employee.
 *   Both due by the 15th of the following month (ECR on the EPFO portal, contributions on the ESIC portal).
 * - Code on Social Security, 2020 in force since 21 November 2025; the definition of wages changed.
 * - No government fee to register. Companies incorporated through SPICe+ may already hold PF and ESI codes.
 * - PF wage ceiling: ₹25,000 a month from 17 September 2026 (S.O. 5109(E), EPFO FAQs).
 * Honesty rules: no prices, timelines are estimates, no promise about how fast EPFO or ESIC process anything.
 */
export function pfEsiAreaPage({ id, area, kicker, sub }: AreaInput): LicencePageData {
  const v = areaIndex(id);
  const office = isOfficeArea(area);

  const benefits = [
    { icon: "ShieldCheck", title: "No surprise dues", line: "On-time registration and payment keep interest and damages away." },
    { icon: "Stethoscope", title: "Medical cover for staff", line: "ESI gives covered employees and their families access to medical care." },
    { icon: "Coins", title: "Savings for employees", line: "PF builds a retirement fund and pension for every member." },
    { icon: "CalendarCheck", title: "The 15th, every month", line: "Returns prepared early, so the due date is never a last-minute rush." },
    { icon: "FileCheck2", title: "Ready for contracts", line: "Many clients and tenders ask for PF and ESI codes before awarding work." },
    { icon: "ClipboardCheck", title: "Ready for inspections", line: "Wage, attendance and contribution records kept in order." },
    { icon: "Users", title: "Easier hiring", line: "People prefer employers who offer PF and ESI from the first month." },
    { icon: "Clock", title: "Less paperwork for you", line: "You send the salary sheet; we handle both portals." },
    { icon: "UserCheck", title: "Employee records that match", line: "Correct UAN and KYC details mean fewer stuck claims and transfers." },
    { icon: "Wallet", title: "Tax deduction protected", line: "Employees' share paid late can cost the employer its tax deduction." },
  ];

  const applicants = [
    { icon: "Factory", title: "Factories and workshops", line: "Manufacturing units with permanent, shift and contract workers." },
    { icon: "Store", title: "Shops and showrooms", line: "Retail businesses with sales, billing and store staff." },
    { icon: "Laptop", title: "IT and office teams", line: "Software firms, agencies and back offices that are hiring." },
    { icon: "UtensilsCrossed", title: "Restaurants and hotels", line: "Kitchens, cafes and hotels with frequent joiners and leavers." },
    { icon: "Stethoscope", title: "Clinics and hospitals", line: "Nursing, lab, pharmacy and support staff." },
    { icon: "GraduationCap", title: "Schools and institutes", line: "Teaching and non-teaching staff on monthly pay." },
    { icon: "HardHat", title: "Contractors", line: "Firms that supply workers to sites, offices and plants." },
    { icon: "Truck", title: "Transport and logistics", line: "Drivers, loaders, warehouse and delivery teams." },
    { icon: "ShieldCheck", title: "Security and housekeeping", line: "Agencies with staff spread across client locations." },
    { icon: "Rocket", title: "Startups", line: "Young companies making their first ten or twenty hires." },
    { icon: "HeartHandshake", title: "NGOs and trusts", line: "Organisations with salaried staff on their rolls." },
    { icon: "BadgeCheck", title: "Smaller employers", line: "Teams below the limit that want to offer PF voluntarily." },
  ];

  const documents = [
    { icon: "Building2", title: "About the business", items: ["PAN card", "Incorporation, GST or shop registration", "Address proof", "Bank account details"], hint: vary(["Proprietorships and partnerships can use their GST or registration certificate.", "We tell you which certificate works for your type of business.", "Companies formed through SPICe+ may already have PF and ESI codes. We check first."], v) },
    { icon: "IdCard", title: "About your employees", items: ["Aadhaar and PAN", "Date of joining and salary", "Bank account details", "Existing UAN or ESI number, if any"], hint: vary(["Names and dates should match Aadhaar, or the UAN can get stuck.", "An employee who has worked elsewhere usually has a UAN already.", "Family details are needed for ESI cover and nominations."], v, 1) },
    { icon: "ReceiptText", title: "For each month's filing", items: ["Salary sheet", "Attendance or days worked", "New joiners and leavers", "Any change in pay"], hint: vary(["One salary sheet is enough for both PF and ESI.", "Send it in the first week of the month so there is time to check.", "An Excel sheet or a photo of the register both work."], v, 2) },
  ];

  const steps = [
    { title: vary(["Check what applies", "Review your headcount", "Confirm PF, ESI or both"], v), time: "Day 1", sub: "We look at your staff count, wages and location, and tell you what you need." },
    { title: vary(["Collect the details", "Gather employee data", "Get the records ready"], v, 1), time: "1-3 days", sub: "Business papers and employee details sent on WhatsApp or email, then checked." },
    { title: vary(["Register with EPFO and ESIC", "File the registrations", "Apply on both portals"], v, 2), time: "1-2 days", sub: "Applications filed online. If you already have codes, we skip this step." },
    { title: vary(["Set up your employees", "Link UANs and ESI numbers", "Add your team"], v), time: "After codes are issued", sub: "UANs created or linked, KYC updated and ESI numbers generated." },
    { title: vary(["File every month", "Monthly returns", "Stay on schedule"], v, 1), time: "By the 15th", sub: "PF and ESI worked out from your salary sheet, filed and confirmed to you." },
  ];

  const mistakes = [
    { icon: "Hourglass", title: "Registering late", problem: "The team crosses 10 or 20 people and nobody notices for months.", fix: "We track your headcount and register as soon as coverage applies." },
    { icon: "Calculator", title: "The wrong wage base", problem: "Contributions worked out on only part of the salary that counts as wages.", fix: "We check your pay structure against the current definition of wages." },
    { icon: "Users", title: "Staff left out", problem: "Contract, part-time or probation staff missed, though they may be covered.", fix: "We review the full staff list, not just the payroll sheet." },
    { icon: "CalendarClock", title: "Paying after the 15th", problem: "Late PF or ESI payments attract interest, and damages can follow.", fix: "Returns are prepared early and we remind you before the due date." },
    { icon: "IdCard", title: "KYC that doesn't match", problem: "A different spelling or birth date from Aadhaar blocks the UAN.", fix: "We check each employee's details before filing." },
    { icon: "Shuffle", title: "Employees shown as consultants", problem: "If the work is really employment, past contributions can be demanded.", fix: "We review roles with you and flag the risky ones." },
    { icon: "UserCheck", title: "Exit dates not updated", problem: "A leaver can't transfer or withdraw PF smoothly without an exit date.", fix: "Leavers are marked in the same month's filing." },
    { icon: "FileWarning", title: "Ignoring a notice", problem: "An EPFO or ESIC letter left unanswered can end in an assessment.", fix: "We read the notice, gather the records and draft the reply." },
  ];

  const compliance = [
    { icon: "ReceiptText", label: "By the 15th", title: "PF return (ECR)", line: "Each employee's wages and contributions uploaded and paid on the EPFO portal.", highlight: true },
    { icon: "Stethoscope", label: "By the 15th", title: "ESI contribution", line: "Employer and employee shares filed and paid on the ESIC portal." },
    { icon: "UserPlus", label: "As people join", title: "New employees", line: "UAN linked or created, ESI number generated and nominations recorded." },
    { icon: "RefreshCw", label: "As people leave", title: "Exits and transfers", line: "Exit dates updated so PF can be transferred or claimed." },
    { icon: "ClipboardCheck", label: "Ongoing", title: "Registers and records", line: "Wage, attendance and contribution records kept for inspections." },
    { icon: "SearchCheck", label: "When pay changes", title: "Coverage review", line: "Salary revisions checked for their effect on ESI cover and PF wages." },
  ];

  const faqPool = [
    { q: `When does a business in ${area} need PF registration?`, a: "PF is compulsory once the establishment has 20 or more employees. Below that you can register voluntarily. Coverage generally continues even if your headcount drops later." },
    { q: `When does ESI apply to employers in ${area}?`, a: "ESI generally applies to establishments with 10 or more employees in notified areas, and covers employees earning up to ₹21,000 a month (₹25,000 for persons with disabilities). We check the position for your exact address before applying." },
    { q: "How much are PF and ESI contributions?", a: "PF is usually 12% of wages from the employee and 12% from the employer, with part of the employer's share going to the pension scheme and small charges added. ESI is 3.25% from the employer and 0.75% from the employee." },
    { q: "When are PF and ESI due each month?", a: "Both are due by the 15th of the following month. The PF return (ECR) is filed on the EPFO portal and ESI contributions on the ESIC portal, each with its payment." },
    { q: "What happens if we pay late?", a: "Late payments attract interest, and damages can be added. The employer can also lose the income tax deduction for employees' contributions that were deducted from salary but paid late." },
    { q: "We already have PF and ESI codes. Can you take over the monthly filing?", a: "Yes. We check your past returns and employee records first, list anything that needs correcting, and then file every month from your salary sheet." },
    { q: "Is there a government fee to register?", a: "No. There is no government fee for PF or ESI registration. You pay our professional fee, which we confirm in writing before we start." },
    { q: "What is a UAN?", a: "The Universal Account Number is an employee's permanent PF number. It stays the same across jobs, so a new joiner's existing UAN is linked instead of creating another one." },
    { q: "Have the labour codes changed PF and ESI?", a: "PF and ESI now come under the Code on Social Security, 2020, in force since 21 November 2025. The basic duties remain, but the definition of wages has changed, so it is worth having your pay structure checked." },
    { q: "How long does PF and ESI registration take?", a: "It is done online and usually takes a few working days once the documents are ready. EPFO and ESIC set the pace, so we treat this as an estimate." },
  ];

  const officeFaq = office
    ? { q: "Where is your office?", a: "Our office is in Karaima Nagar, Kundrathur, open Monday to Saturday, 9 am to 7 pm. Bring your salary sheet, or send it to us on WhatsApp or email." }
    : { q: `Do you have an office in ${area}?`, a: `Our office is in Karaima Nagar, Kundrathur. Employers in ${area} send us their salary sheets on WhatsApp or email, and are welcome to visit Monday to Saturday, 9 am to 7 pm.` };

  return {
    id,
    service: PF_ESI_SERVICE,
    meta: {
      title: fitTitle("PF and ESI Consultant", area),
      description: fitDescription([
        `PF and ESI consultant in ${area} for every employer: registration, monthly returns, UAN and KYC, and help with notices.`,
        `PF and ESI registration and monthly return filing in ${area}. Send your salary sheet and we file both by the 15th.`,
        `Hiring in ${area}? We handle PF and ESI registration, employee setup, monthly filing and inspection support for you.`,
      ], v),
    },
    hero: {
      headline: { line1: "PF & ESI Consultant", line2Before: "", accent: `in ${area}` },
      sub,
      badges: heroTrustPoints,
      whatsapp: `Hi National Filings, I need help with PF and ESI for my business in ${area}. Can we talk?`,
    },
    illustration: {
      icon: "Users",
      kicker,
      title: vary(["PF & ESI Active", "Returns Filed", "Employer Registered", "Team Covered"], v),
      line: `Your ${area} team`,
      stamp: vary(["Filed on time", "Registered", "Up to date"], v),
      chips: [vary(["PF code issued", "ECR uploaded", "Challan paid"], v), vary(["ESI code issued", "ESI filed", "Family covered"], v, 1), vary(["UANs linked", "KYC matched", "Joiners added"], v, 2)],
      steps: ["Check", "Register", "Add staff", "File", "Repeat"],
    },

    benefitsSection: {
      title: vary([`Why ${area} employers get PF and ESI right`, `What PF and ESI do for your ${area} business`, `The value of proper PF and ESI in ${area}`, `Good reasons to sort out PF and ESI in ${area}`], v),
      lead: vary([
        "PF and ESI protect your employees, and filing them properly protects you.",
        "It is a small monthly job when it is set up well, and an expensive one when it isn't.",
        "Staff get savings and medical cover. You get clean records and no unexpected demands.",
      ], v, 1),
      cta: {
        title: vary(["Not sure if PF or ESI applies?", "Close to 10 or 20 employees?", "Behind on your filings?"], v),
        sub: "Tell us your headcount and salary range. We'll say what applies, from when, and what to do next.",
        message: `Hi National Filings, can you tell me whether PF and ESI apply to my business in ${area}?`,
      },
    },
    benefits: pick(benefits, v, 8, 3),

    applicantsSection: {
      title: vary([`Employers we help in ${area}`, `PF and ESI for every business in ${area}`, `Who we file for in ${area}`, `Every kind of employer in ${area}`], v, 2),
      lead: vary([
        "The rules look at how many people you employ and what they earn, not at what your business does.",
        "Two people or two hundred, we set up what applies and keep it running.",
        "Every trade has its own staffing pattern. We fit the monthly routine around yours.",
      ], v),
    },
    applicants: pick(applicants, v, 8, 5),

    highlights: {
      eyebrow: "What applies to you",
      title: vary([`PF or ESI: what your ${area} business needs`, `PF and ESI limits for ${area} employers`, `Which one applies to your ${area} team`, `PF and ESI in ${area} at a glance`], v),
      lead: "Headcount decides whether you register. Wages decide which employees are covered and how much is paid.",
      items: [
        { icon: "UserPlus", label: "ESI", title: "10 or more employees", line: "Applies in notified areas, for employees earning up to ₹21,000 a month." },
        { icon: "Users", label: "PF", title: "20 or more employees", line: "Compulsory at 20, and open to smaller employers who choose to join.", highlight: true },
        { icon: "Coins", label: "PF contribution", title: "12% + 12% of wages", line: "Usually paid by employee and employer, with part going to the pension scheme." },
        { icon: "Percent", label: "ESI contribution", title: "3.25% + 0.75%", line: "The employer pays the larger share. Very low daily wages are exempt from the employee share." },
      ],
    },

    documentsSection: {
      title: vary([`Documents for PF and ESI in ${area}`, `What we need from your ${area} business`, `Papers to keep ready in ${area}`], v, 1),
      lead: "Photos and scans on WhatsApp are fine. We check every record before it goes on a portal.",
    },
    documents,
    documentsNote: {
      title: "Employee details incomplete?",
      sub: "Start with your PAN and a list of employees. We'll tell you what is missing and how to get it.",
      message: `Hi National Filings, I'd like to start PF and ESI for my business in ${area}. What should I send?`,
    },

    processSection: {
      title: vary([`How we set up PF and ESI in ${area}`, `PF and ESI in ${area}, step by step`, `From first hire to monthly filing in ${area}`], v),
      lead: office ? "Walk in to our Kundrathur office, or do everything over WhatsApp and email." : "Everything can be done over WhatsApp and email, and our Kundrathur office is open if you prefer to meet.",
      cta: {
        title: "Start with a coverage check",
        sub: "One short call tells you whether PF, ESI or both apply to your team.",
        message: `Hi National Filings, I'd like a PF and ESI coverage check for my business in ${area}.`,
      },
    },
    steps,
    processNote: "Timelines are estimates and depend on your documents and on how quickly EPFO and ESIC process the application.",

    mistakesSection: {
      title: vary([`PF and ESI mistakes we fix in ${area}`, `Where ${area} employers slip up on PF and ESI`, `PF and ESI errors to avoid in ${area}`], v, 2),
      lead: "Most demands and notices start with something small that was left uncorrected for months.",
    },
    mistakes: pick(mistakes, v, 4, 3),

    costSection: {
      title: vary([`PF and ESI consultant fees in ${area}`, `What PF and ESI compliance costs in ${area}`, `PF and ESI costs for ${area} employers`], v),
      lead: "Registration has no government fee. Our own fee is based on your headcount and agreed in writing first.",
      cta: {
        title: "Ask for a written quote",
        sub: "Tell us how many employees you have and whether you need registration, monthly filing or both.",
        message: `Hi National Filings, can I get a quote for PF and ESI services in ${area}?`,
      },
    },
    costs: [
      { icon: "Landmark", label: "₹0", title: "Government fee", line: "EPFO and ESIC do not charge for registration.", highlight: true },
      { icon: "FilePen", label: "One time", title: "Registration support", line: "Coverage check, applications and employee setup." },
      { icon: "CalendarCheck", label: "Monthly", title: "Return filing", line: "PF and ESI returns, quoted by the number of employees." },
      { icon: "Wallet", label: "Paid to EPFO and ESIC", title: "Contributions", line: "Employer and employee shares, separate from our fee." },
    ],

    compliance: {
      eyebrow: "Month after month",
      title: vary([`PF and ESI routine for ${area} employers`, `Staying compliant in ${area} after registration`, `What we look after each month in ${area}`], v, 1),
      lead: "Registration is done once. These are the things that keep it in good order.",
      items: pick(compliance, v, 4, 1),
    },

    reasonsTitle: vary([`Why ${area} employers choose National Filings`, `Why hand your PF and ESI to us`, `Why businesses in ${area} stay with us`], v, 2),
    reasons: [
      { icon: "SearchCheck", title: "We check before we file", line: "Returns are matched with your salary sheet every month." },
      { icon: "Layers", title: "PF and ESI together", line: "One salary sheet, one contact, both portals handled." },
      { icon: "ClipboardCheck", title: "Help with notices", line: "Records prepared and replies drafted for EPFO and ESIC." },
      { icon: "MessageCircle", title: "WhatsApp updates", line: "Challans and confirmations sent to you each month." },
      { icon: "MapPinned", title: office ? "Right here in Kundrathur" : "Office in Kundrathur", line: "Meet us Monday to Saturday, 9 am to 7 pm." },
      { icon: "Award", title: "Experience since 2012", line: "Registration and compliance work for Chennai businesses." },
    ],

    faqTitle: vary([`PF and ESI in ${area}: your questions`, `Questions ${area} employers ask about PF and ESI`, `PF and ESI in ${area}: FAQs`], v),
    faqs: [...pick(faqPool, v, 6, 3), officeFaq],

    related: nearbyAreas(id),
    relatedTitle: `PF and ESI consultants in areas near ${area}`,

    final: {
      title: vary([`Sort out PF and ESI in ${area}`, `Hand over your PF and ESI in ${area}`, `Get PF and ESI right in ${area}`], v, 1),
      sub: "Tell us your headcount and where things stand today. We'll set up what is missing and file every month.",
      message: `Hi National Filings, I need PF and ESI support in ${area}. Where do we start?`,
    },
    catalogue: [`PF registration in ${area}`, `ESI registration in ${area}`, `PF return filing in ${area}`, `ESI return filing in ${area}`],
  };
}
