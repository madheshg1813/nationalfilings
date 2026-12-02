import type { LicencePageData } from "../../licences/types";
import { heroTrustPoints } from "@/lib/proof";
import { SERVICE, nearbyAreas } from "../shared";
import { type AreaInput, areaIndex, fitDescription, fitTitle, isOfficeArea, pick, vary } from "./kit";

/**
 * Generic company registration page for one area (P1-A1 to P1-A12). Covers every business, whatever it does: private
 * limited company, LLP, OPC, partnership firm and proprietorship. No niche audience.
 *
 * Facts (Companies Act, 2013 and LLP Act, 2008; as on the Company Registration pillar and cluster pages):
 * - Private limited: at least two directors and two shareholders, up to 200 members, no minimum capital; incorporated
 *   through SPICe+ with name reservation, DIN for directors, and PAN and TAN issued with the certificate.
 * - OPC: one member who is a natural person and an Indian citizen, with a nominee.
 * - LLP: at least two designated partners, incorporated through FiLLiP; the LLP agreement is filed in Form 3 within 30 days.
 * - Partnership firm: partnership deed on stamp paper, registered with the Registrar of Firms in Tamil Nadu.
 * - Proprietorship: no single registration; it is set up through GST, Udyam and Shop and Establishment registrations.
 * - After incorporation: INC-20A (commencement of business) within 180 days, first auditor within 30 days, then yearly
 *   AOC-4, MGT-7/7A and DIR-3 KYC; LLPs file Form 11 and Form 8 every year.
 * Government fees and stamp duty "as per MCA and Tamil Nadu rates"; no professional fee figures; timelines are estimates.
 */
export function companyAreaPage({ id, area, kicker, sub }: AreaInput): LicencePageData {
  const v = areaIndex(id);
  const office = isOfficeArea(area);

  const benefits = [
    { icon: "ShieldCheck", title: "Limited liability", line: "With a company or LLP, your personal assets are kept apart from business debts." },
    { icon: "Banknote", title: "A current account in the business name", line: "Payments come into the business, not your personal savings account." },
    { icon: "BadgeCheck", title: "Credibility with customers", line: "Clients, suppliers and large buyers prefer dealing with a registered entity." },
    { icon: "TrendingUp", title: "Room to raise funds", line: "A private limited company can bring in investors by issuing shares." },
    { icon: "Landmark", title: "Loans and schemes", line: "Banks and government schemes look for a registered business with clean records." },
    { icon: "Users", title: "Clear ownership", line: "Each partner's or shareholder's share is written down from day one." },
    { icon: "RefreshCw", title: "Continuity", line: "A company or LLP carries on even when owners or directors change." },
    { icon: "Handshake", title: "Tenders and vendor codes", line: "Many corporate and government buyers register only incorporated suppliers." },
    { icon: "Percent", title: "Tax planning options", line: "The right structure can lower your tax as profits grow." },
    { icon: "Briefcase", title: "Easier to sell or pass on", line: "Shares and partnership interests can be transferred with proper paperwork." },
  ];

  const applicants = [
    { icon: "Rocket", title: "Startups", line: "Founders building a product or service and planning to raise funds." },
    { icon: "Store", title: "Shops and retailers", line: "Stores, showrooms and outlets moving to a formal structure." },
    { icon: "Factory", title: "Manufacturers", line: "Units and workshops supplying parts, goods or job work." },
    { icon: "Laptop", title: "IT and digital services", line: "Software, design, marketing and online businesses." },
    { icon: "Stethoscope", title: "Clinics and healthcare", line: "Doctors, labs, pharmacies and wellness businesses." },
    { icon: "UtensilsCrossed", title: "Food and hospitality", line: "Restaurants, cloud kitchens, caterers and hotels." },
    { icon: "Truck", title: "Transport and logistics", line: "Fleet owners, couriers and warehousing businesses." },
    { icon: "HardHat", title: "Construction and real estate", line: "Builders, contractors and property businesses." },
    { icon: "GraduationCap", title: "Education and training", line: "Coaching centres, academies and training institutes." },
    { icon: "Globe", title: "Importers and exporters", line: "Businesses trading across borders." },
    { icon: "ShoppingCart", title: "E-commerce sellers", line: "Brands selling on marketplaces or their own websites." },
    { icon: "UserRound", title: "Freelancers and consultants", line: "Professionals turning a practice into a firm." },
  ];

  const documents = [
    { icon: "IdCard", title: "For each director or partner", items: ["PAN card", "Aadhaar card", "Passport-size photo", "Mobile number and email"], hint: vary(["We arrange digital signatures for everyone who signs.", "Foreign nationals need a passport and an address proof instead.", "All of this can be shared on WhatsApp."], v) },
    { icon: "Home", title: "For the registered office", items: ["Rent agreement or sale deed", "Recent electricity or water bill", "No-objection letter from the owner"], hint: vary([`A home address in ${area} can be the registered office.`, "The office can be rented, owned or a family member's property.", "The utility bill should be less than two months old."], v, 1) },
    { icon: "FileText", title: "About the business", items: ["Two or three name options", "What the business will do", "Capital and each owner's share"], hint: vary(["We check name availability before filing.", "We draft the MoA and AoA, or the LLP or partnership deed.", "No minimum capital is needed for a private limited company."], v, 2) },
  ];

  const steps = [
    { title: vary(["Choose the structure", "Pick the right business form", "Settle the structure"], v), time: "Day 1", sub: "Private limited, LLP, OPC, partnership or proprietorship, based on your plans." },
    { title: vary(["Digital signatures", "DSC for signatories", "Signatures ready"], v, 1), time: "1-2 days", sub: "Digital signatures for the directors or partners who sign the forms." },
    { title: vary(["Name approval", "Reserve the name", "Check and reserve the name"], v, 2), time: "2-4 days", sub: "Name checked against existing companies and trademarks, then reserved." },
    { title: vary(["File the incorporation", "Submit to the MCA", "Prepare and file the forms"], v), time: "3-7 days", sub: "MoA, AoA or the LLP agreement drafted and filed with the MCA." },
    { title: vary(["Certificate, PAN and TAN", "Incorporated", "Ready to trade"], v, 1), time: "On approval", sub: "Certificate of incorporation with PAN and TAN, then help with the bank account." },
  ];

  const mistakes = [
    { icon: "FileWarning", title: "A name that gets rejected", problem: "Names too close to an existing company or trademark are refused, which costs time.", fix: "We search before filing and keep backup names ready." },
    { icon: "Layers", title: "The wrong structure", problem: "A partnership chosen to save cost can leave owners personally liable later.", fix: "We compare structures against your risk, funding and tax plans." },
    { icon: "Home", title: "Address proof that doesn't match", problem: "A utility bill in a different name or an old date holds up the filing.", fix: "We check every document before it goes to the MCA." },
    { icon: "CalendarClock", title: "Missing the first deadlines", problem: "INC-20A and the first auditor appointment are due soon after incorporation, with penalties for delay.", fix: "We send reminders and file them for you." },
    { icon: "Users", title: "No agreement between owners", problem: "Founders split without written terms on shares, roles and exits.", fix: "We draft the shareholding and partnership terms clearly." },
    { icon: "Banknote", title: "Mixing personal and business money", problem: "Running business payments through a personal account causes tax trouble.", fix: "We help open the current account straight after registration." },
  ];

  const compliance = [
    { icon: "CalendarCheck", label: "Within 180 days", title: "Commencement of business", line: "Form INC-20A confirming the share capital has been paid in." },
    { icon: "UserCheck", label: "Within 30 days", title: "First auditor", line: "The board appoints the company's first auditor." },
    { icon: "SearchCheck", label: "Every year", title: "Annual filings", line: "Financial statements and the annual return filed with the MCA.", highlight: true },
    { icon: "IdCard", label: "Every year", title: "Director KYC", line: "DIR-3 KYC for every director holding a DIN." },
    { icon: "ScrollText", label: "LLPs", title: "Form 11 and Form 8", line: "The LLP's annual return and statement of accounts." },
    { icon: "ReceiptText", label: "Every year", title: "Income tax return", line: "The business files its own return, with an audit where required." },
  ];

  const faqPool = [
    { q: `Which structure is best for a business in ${area}?`, a: "It depends on your plans. A private limited company suits businesses that want investors or limited liability. An LLP suits partners who want limited liability with less compliance. An OPC suits a single founder. A partnership or proprietorship is simplest but without limited liability." },
    { q: "How long does company registration take?", a: "Usually a few working days once documents are complete, but it depends on name approval and MCA processing. We give you an estimate when we start." },
    { q: "Is there a minimum capital for a private limited company?", a: "No. You can start with any amount of capital that suits the business." },
    { q: "Can I register a company from my home address?", a: "Yes. A residential address can be the registered office, with a utility bill and the owner's no-objection letter." },
    { q: "How many people do I need?", a: "A private limited company needs at least two directors and two shareholders, who can be the same people. An LLP needs two designated partners. An OPC needs one member and a nominee." },
    { q: "What do I get after registration?", a: "A certificate of incorporation with the company's PAN and TAN. We then help with the bank account, GST registration if needed, and the first compliance filings." },
    { q: "Can I convert my proprietorship or partnership into a company later?", a: "Yes. A partnership can be converted into an LLP or company, and a proprietor can move the business into a new company. We guide you through the steps." },
    { q: "What compliance does a company have every year?", a: "Annual financial statements and annual return with the MCA, director KYC, an audit, and the income tax return. LLPs file Form 11 and Form 8." },
    { q: "Do I need GST registration as well?", a: "Only if your turnover crosses the limit or your business needs it, for example for interstate sales of goods or selling on marketplaces. We check this when we register the company." },
    { q: "Can an NRI or foreign national be a director?", a: "Yes. A company can have foreign directors, but at least one director must be resident in India." },
  ];

  const officeFaq = office
    ? { q: "Where is your office?", a: "Our office is in Karaima Nagar, Kundrathur, open Monday to Saturday, 9 am to 7 pm. You can visit us or work with us over WhatsApp and email." }
    : { q: `Do you have an office in ${area}?`, a: `Our office is in Karaima Nagar, Kundrathur. Businesses in ${area} work with us over WhatsApp and email, and are welcome to visit us Monday to Saturday, 9 am to 7 pm.` };

  return {
    id,
    service: SERVICE,
    meta: {
      title: fitTitle("Company Registration", area),
      description: fitDescription([
        `Company registration in ${area} for every business: private limited, LLP, OPC, partnership and proprietorship, handled end to end.`,
        `Register your business in ${area}. Name approval, digital signatures, incorporation, PAN and TAN, with help choosing the structure.`,
        `Start a private limited company, LLP or OPC in ${area}. Documents, MCA filing and post-incorporation compliance in one place.`,
      ], v),
    },
    hero: {
      headline: { line1: "Company Registration", line2Before: "", accent: `in ${area}` },
      sub,
      badges: heroTrustPoints,
      whatsapp: `Hi National Filings, I want to register my business in ${area}. Can we talk?`,
    },
    illustration: {
      icon: "Building2",
      kicker,
      title: vary(["Company Registered", "LLP Registered", "OPC Registered", "Incorporated"], v),
      line: `Your ${area} Business`,
      stamp: "Certificate issued",
      chips: [vary(["Name approved", "DSC ready", "MoA and AoA drafted"], v), vary(["PAN and TAN", "DIN allotted", "Bank account opened"], v, 1), vary(["INC-20A filed", "GST ready", "Auditor appointed"], v, 2)],
      steps: ["Structure", "DSC", "Name", "Filing", "Certificate"],
    },

    benefitsSection: {
      title: vary([`Why register your business in ${area}`, `What registration does for a ${area} business`, `The benefits of a registered business in ${area}`, `Why ${area} owners register their business`], v),
      lead: vary([
        "Whatever you sell or make, a registered business protects you, builds trust and opens doors to funding.",
        "Registration turns an informal setup into a business that banks, buyers and investors take seriously.",
        "The right structure protects your personal assets and makes growth easier.",
      ], v, 1),
      cta: {
        title: vary(["Not sure which structure?", "Starting something new?", "Ready to make it official?"], v),
        sub: "Tell us about your business and plans. We'll suggest the right structure and what you need.",
        message: `Hi National Filings, I'm starting a business in ${area}. Which structure should I choose?`,
      },
    },
    benefits: pick(benefits, v, 8, 3),

    applicantsSection: {
      title: vary([`Businesses we register in ${area}`, `Every kind of business in ${area}`, `Who we help in ${area}`, `From shops to startups in ${area}`], v, 2),
      lead: vary([
        "We register businesses of every type and size, from first-time founders to established firms.",
        "Whatever your trade, the registration steps are the same; we tailor the structure and documents.",
        "New ventures and existing businesses alike, we set up the structure that fits.",
      ], v),
    },
    applicants: pick(applicants, v, 8, 5),

    highlights: {
      eyebrow: "Choosing the structure",
      title: vary([`Which business structure suits you in ${area}?`, `Company, LLP or firm in ${area}?`, `Comparing business structures in ${area}`, `Five ways to register a business in ${area}`], v),
      lead: "Each structure differs in liability, compliance and how easily it can grow or raise money.",
      items: [
        { icon: "Building2", label: "Two or more owners", title: "Private limited company", line: "Limited liability, can raise funds by issuing shares. The most common choice for growing businesses.", highlight: true },
        { icon: "Handshake", label: "Two or more partners", title: "LLP", line: "Limited liability with lighter compliance than a company. Suits professional firms and partners." },
        { icon: "UserRound", label: "One founder", title: "One Person Company", line: "Limited liability for a single owner, with a nominee." },
        { icon: "Store", label: "Simplest start", title: "Partnership or proprietorship", line: "Quick and low cost, but the owners are personally liable for debts." },
      ],
    },

    documentsSection: {
      title: vary([`Documents for company registration in ${area}`, `What we need to register your ${area} business`, `Papers for business registration in ${area}`], v, 1),
      lead: "Most of this can be shared on WhatsApp. We prepare the forms, MoA, AoA and agreements ourselves.",
    },
    documents,
    documentsNote: {
      title: "Not sure which documents apply?",
      sub: "Tell us the structure you're considering and how many owners there are. We'll send a checklist.",
      message: `Hi National Filings, what documents do I need to register a business in ${area}?`,
    },

    processSection: {
      title: vary([`How we register a business in ${area}`, `Company registration in ${area}, step by step`, `From idea to incorporation in ${area}`], v),
      lead: office ? "You can meet us at our Kundrathur office or handle everything online." : "The whole process runs online, and you can also meet us at our Kundrathur office.",
      cta: {
        title: "Start with a short call",
        sub: "We'll ask about your business, your partners and your plans, then suggest the structure.",
        message: `Hi National Filings, I'd like to register a company in ${area}. Can we have a call?`,
      },
    },
    steps,
    processNote: "Timelines are estimates and depend on name approval and MCA processing.",

    mistakesSection: {
      title: vary([`Mistakes we fix for ${area} businesses`, `Common registration mistakes in ${area}`, `What delays company registration in ${area}`], v, 2),
      lead: "Most delays come from avoidable document and planning issues.",
    },
    mistakes: pick(mistakes, v, 4, 1),

    costSection: {
      title: vary([`Company registration cost in ${area}`, `What it costs to register a business in ${area}`, `Fees for company registration in ${area}`], v),
      lead: "Government fees depend on the structure and capital. Our fee is confirmed in writing before we start.",
      cta: {
        title: "Ask for a written quote",
        sub: "Tell us the structure and the number of directors or partners.",
        message: `Hi National Filings, can I get a quote for company registration in ${area}?`,
      },
    },
    costs: [
      { icon: "Landmark", label: "As per MCA rates", title: "Government fees", line: "Filing fees set by the MCA for your structure and capital." },
      { icon: "Stamp", label: "As per Tamil Nadu rates", title: "Stamp duty", line: "On the MoA, AoA or agreement, depending on capital.", highlight: true },
      { icon: "KeyRound", label: "Per signatory", title: "Digital signatures", line: "One for each director or partner who signs the forms." },
      { icon: "FilePen", label: "Quoted upfront", title: "Our professional fee", line: "Depends on the structure and the number of owners." },
    ],

    compliance: {
      eyebrow: "After registration",
      title: vary([`Keeping your ${area} business compliant`, `Yearly compliance for ${area} companies`, `What comes after incorporation in ${area}`], v, 1),
      lead: "A few filings every year keep your business in good standing and free of penalties.",
      items: pick(compliance, v, 4, 1),
    },

    reasonsTitle: vary([`Why ${area} businesses choose National Filings`, `Why register your ${area} business with us`, `Why founders in ${area} work with us`], v, 2),
    reasons: [
      { icon: "Layers", title: "Every structure", line: "Companies, LLPs, OPCs, partnerships and proprietorships." },
      { icon: "SearchCheck", title: "Name checked first", line: "Fewer rejections and resubmissions." },
      { icon: "CalendarClock", title: "Compliance reminders", line: "We remind you before every due date after incorporation." },
      { icon: "MessageCircle", title: "WhatsApp updates", line: "Share documents and track progress without visiting." },
      { icon: "MapPinned", title: office ? "Right here in Kundrathur" : "Office in Kundrathur", line: "Meet us Monday to Saturday, 9 am to 7 pm." },
      { icon: "Award", title: "Experience since 2012", line: "Registration and compliance work for Chennai businesses." },
    ],

    faqTitle: vary([`Company registration in ${area}: your questions`, `Questions about registering a business in ${area}`, `Company registration in ${area}: FAQs`], v),
    faqs: [...pick(faqPool, v, 6, 3), officeFaq],

    related: nearbyAreas(id),
    relatedTitle: `Company registration in areas near ${area}`,

    final: {
      title: vary([`Register your business in ${area}`, `Start your company in ${area}`, `Make your ${area} business official`], v, 1),
      sub: "Tell us about your business. We'll suggest the structure, prepare the documents and handle the filing.",
      message: `Hi National Filings, I want to register my business in ${area}. Where do we start?`,
    },
    catalogue: [`Private limited company registration in ${area}`, `LLP registration in ${area}`, `OPC registration in ${area}`, `Partnership firm registration in ${area}`],
  };
}
