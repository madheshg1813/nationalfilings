import type { LicencePageData } from "../../licences/types";
import { heroTrustPoints } from "@/lib/proof";
import { NGO_SERVICE, nearbyAreas } from "../shared";
import { type AreaInput, areaIndex, fitDescription, fitTitle, isOfficeArea, pick, vary } from "./kit";

/**
 * Generic NGO registration page for one area (P4-A1 to P4-A12). Covers every kind of NGO: trusts, societies and Section 8
 * companies, for any cause. No niche audience.
 *
 * Facts (checked Nov 2026, carried over from the earlier area pages):
 * - Tamil Nadu has no separate public trusts act; a public charitable trust is created by a trust deed registered with the
 *   Sub-Registrar. Societies register under the Tamil Nadu Societies Registration Act, 1975 with the District Registrar
 *   (at least seven members). Section 8 company under the Companies Act, 2013: charitable objects, no dividends, licence
 *   through SPICe+, at least two directors for a private Section 8 company, no minimum capital.
 * - Income-tax Act, 2025 from 1 April 2026: registration (formerly 12A/12AB) is section 332; donor approval (formerly 80G)
 *   is section 354. Form 104 for provisional registration/approval (valid three tax years or until six months from the start
 *   of activities, whichever is earlier, per the CBDT FAQ), then Form 105 for regular registration, valid five tax years.
 *   Registrations under the old Act stay valid until they expire.
 * - 85% of income to be applied or accumulated; anonymous donations above the higher of ₹1 lakh or 5% of total donations
 *   are taxed at 30%.
 * - CSR implementing agencies: trust, society or Section 8 company with 12A and 80G, three-year track record, Form CSR-1.
 * - FCRA registration needs three years of existence and the prescribed spend on core activities; newer NGOs can seek prior
 *   permission for a specific grant. NGO Darpan (NITI Aayog) gives a unique ID used for government schemes.
 * - A wholly religious trust can get registration for exemption but not 80G donor approval.
 * Stamp duty and fees are "as per Tamil Nadu rates"; no professional fee figures; timelines are estimates.
 */
export function ngoAreaPage({ id, area, kicker, sub }: AreaInput): LicencePageData {
  const v = areaIndex(id);
  const office = isOfficeArea(area);

  const benefits = [
    { icon: "Banknote", title: "A bank account in the NGO's name", line: "Donations and grants go into the organisation's account, not a member's personal one." },
    { icon: "ReceiptText", title: "Tax-deductible receipts", line: "With 80G approval, your donors can claim a deduction for what they give." },
    { icon: "ShieldCheck", title: "Income exempt from tax", line: "Money spent on your objects is exempt once the NGO is registered with the tax department." },
    { icon: "Building2", title: "Access to CSR funding", line: "Companies can fund registered NGOs that hold 12A, 80G and CSR-1." },
    { icon: "Landmark", title: "Government schemes and grants", line: "An NGO Darpan ID lets you apply for central and state schemes." },
    { icon: "Users", title: "Clear roles and continuity", line: "Trustees, members or directors are named, so the work carries on when people change." },
    { icon: "BadgeCheck", title: "Credibility with donors", line: "People give more readily to a body they can look up and verify." },
    { icon: "Handshake", title: "Partnerships on paper", line: "A registered body can sign agreements with schools, hospitals, companies and local bodies." },
    { icon: "Globe", title: "A route to foreign funding", line: "Registration is the first step towards FCRA approval later on." },
    { icon: "ScrollText", title: "A legal identity of its own", line: "The NGO can own property, hire staff and enter contracts in its own name." },
  ];

  const applicants = [
    { icon: "GraduationCap", title: "Education and skills", line: "Free tuition, scholarships, libraries, vocational training and schools." },
    { icon: "Stethoscope", title: "Health and medical aid", line: "Medical camps, patient support, blood donation drives and treatment funds." },
    { icon: "HeartHandshake", title: "Social welfare", line: "Help for the elderly, women, children, persons with disabilities and families in need." },
    { icon: "Landmark", title: "Religious and spiritual trusts", line: "Annadhanam, festival committees and devotee groups, with the right tax treatment." },
    { icon: "Leaf", title: "Environment and animals", line: "Tree planting, lake and waste clean-ups, and animal welfare." },
    { icon: "Users", title: "Residents' and community groups", line: "Welfare associations, apartment groups and neighbourhood committees." },
    { icon: "Briefcase", title: "Livelihood and self-help", line: "Women's groups, artisans, farmers and small producers working together." },
    { icon: "Award", title: "Sports, arts and culture", line: "Clubs, cultural associations and heritage groups." },
    { icon: "Building2", title: "CSR partners", line: "NGOs that want to run projects for companies under their CSR budgets." },
    { icon: "UserRound", title: "Family and memorial trusts", line: "A trust set up in a loved one's name to support a cause." },
    { icon: "Store", title: "Professional and trade bodies", line: "Associations of traders, professionals and alumni." },
    { icon: "Soup", title: "Food and relief work", line: "Food banks, community kitchens and disaster relief." },
  ];

  const highlightIntro = [
    `Trust, society or Section 8 company in ${area}?`,
    `Choosing the right NGO structure in ${area}`,
    `Which legal form suits your ${area} NGO`,
    `Three ways to register an NGO in ${area}`,
  ];

  const documents = [
    { icon: "IdCard", title: "For each founder", items: ["PAN card", "Aadhaar card", "Passport-size photo", "Mobile number and email"], hint: vary(["For a Section 8 company, directors also need a digital signature. We arrange it.", "Trustees, members or directors all send the same set.", "We collect these on WhatsApp; originals are needed only for signing."], v) },
    { icon: "Home", title: "For the registered office", items: ["Rent agreement or property tax receipt", "Recent electricity bill", "No-objection letter from the owner"], hint: vary([`A founder's home in ${area} can be the office address.`, "The address can be rented, owned or a member's home.", "If the premises belong to someone else, their written consent is needed."], v, 1) },
    { icon: "FileText", title: "About the NGO", items: ["Proposed name and two alternatives", "The cause and the people you will help", "Where the money will come from"], hint: vary(["We turn this into objects that suit 12A and 80G.", "A short note is enough; we draft the deed or bylaws.", "Any past work, photos or reports also help with tax approvals later."], v, 2) },
  ];

  const steps = [
    { title: vary(["Understand your cause", "Talk through the work", "Map your activities"], v), time: "Day 1", sub: "What you do, for whom, and how it will be funded." },
    { title: vary(["Pick the structure", "Choose trust, society or Section 8", "Settle the legal form"], v, 1), time: "1-2 days", sub: "Weighed against your founders, control and future funding plans." },
    { title: vary(["Draft the documents", "Prepare the deed or bylaws", "Write the objects and rules"], v, 2), time: "2-5 days", sub: "Objects drafted so the tax approvals are not held up later." },
    { title: vary(["Register", "File and register", "Complete the registration"], v), time: "Varies by route", sub: "Sub-Registrar for a trust, District Registrar for a society, MCA for a Section 8 company." },
    { title: vary(["PAN, bank and tax approvals", "12A, 80G and Darpan", "After registration"], v, 1), time: "After registration", sub: "PAN and bank account, then 12A and 80G applied for, and an NGO Darpan ID." },
  ];

  const mistakes = [
    { icon: "FileWarning", title: "Objects copied from another deed", problem: "A borrowed deed often has objects that don't match your work, which can block 12A and 80G.", fix: "We write objects around what your NGO actually does." },
    { icon: "Wallet", title: "Donations in a personal account", problem: "Money collected in a member's account before registration is hard to explain later.", fix: "We open the NGO's own account as soon as it is registered." },
    { icon: "ShieldAlert", title: "Benefit to one person or family", problem: "Help limited to one named person or a closed group is not a public charity.", fix: "Objects are written for a class of people, with a fair way to choose who is helped." },
    { icon: "CalendarClock", title: "Provisional approval left to lapse", problem: "A new NGO gets provisional 12A and 80G, then misses the switch to regular registration.", fix: "We track the deadline and file Form 105 on time." },
    { icon: "Coins", title: "Cash with no donor details", problem: "Anonymous donations above the limit are taxed at 30%.", fix: "UPI collections and a simple donor register for every gift." },
    { icon: "TriangleAlert", title: "Religious and charitable objects mixed", problem: "A wholly religious trust cannot get 80G, and mixed objects need care.", fix: "We explain the tax effect of each object before drafting." },
    { icon: "Building2", title: "Expecting CSR money in year one", problem: "Companies generally need an agency with a three-year track record.", fix: "We set up 12A, 80G and CSR-1 early and help you build records." },
    { icon: "Globe", title: "Foreign donations without FCRA", problem: "Accepting money from abroad without approval is a serious offence.", fix: "We tell you when you qualify and what to do meanwhile." },
  ];

  const compliance = [
    { icon: "Coins", label: "Every year", title: "Apply 85% of income", line: "Spend at least 85% of the year's income on your objects, or accumulate it with the required form." },
    { icon: "SearchCheck", label: "Every year", title: "Audit and return", line: "Accounts audited and the NGO's income tax return filed on time.", highlight: true },
    { icon: "ReceiptText", label: "Every year", title: "Donation statement", line: "Donations reported to the tax department so donors' deductions show up." },
    { icon: "RefreshCw", label: "Before expiry", title: "Renew 12A and 80G", line: "Regular registration runs for five tax years, then must be renewed." },
    { icon: "Building2", label: "Section 8 only", title: "MCA filings", line: "Annual financial statements and annual return filed with the Registrar of Companies." },
    { icon: "Users", label: "Societies", title: "Members and committee", line: "Annual general meeting and committee changes recorded as the bylaws require." },
  ];

  const faqPool = [
    { q: `Which is better for an NGO in ${area}: a trust, a society or a Section 8 company?`, a: "A trust suits a small group of founders who want to keep control. A society suits a wider membership that elects its committee. A Section 8 company needs more filing every year but is the format many companies and large donors prefer. All three can get 12A and 80G." },
    { q: "How many people do I need to start an NGO?", a: "A trust can be formed with two trustees. A society in Tamil Nadu needs at least seven members. A private Section 8 company needs at least two directors and two members." },
    { q: "What are 12A and 80G now?", a: "From 1 April 2026 they fall under the Income-tax Act, 2025: registration for exemption (formerly 12A) is section 332 and donor approval (formerly 80G) is section 354. A new NGO applies in Form 104 for provisional approval, then in Form 105 for regular registration, which runs for five tax years." },
    { q: "Can a religious trust get 80G?", a: "A wholly religious trust can get registration for tax exemption but not 80G approval for donors. A charitable trust, or one with mainly charitable objects, can get both. We explain the effect of each object before the deed is drafted." },
    { q: "Can our NGO receive CSR funds?", a: "Yes, once it is a trust, society or Section 8 company with 12A and 80G, has a track record of at least three years in similar work, and is registered with the MCA in Form CSR-1." },
    { q: "Can we accept donations from abroad?", a: "Only with FCRA approval. Full registration needs at least three years of existence and a minimum spend on your activities. A newer NGO can apply for prior permission to receive a specific grant from a named donor." },
    { q: "How long does NGO registration take?", a: "It depends on the structure and the office: a trust deed is registered at the Sub-Registrar once a slot is booked, a society takes longer with the District Registrar, and a Section 8 company goes through the MCA. We give you an estimate once the structure is settled." },
    { q: "Do we need an office to register an NGO?", a: "You need an address for the registered office. A founder's home or a rented place works, with the owner's no-objection letter." },
    { q: "What is NGO Darpan and do we need it?", a: "NGO Darpan is the NITI Aayog portal that gives each NGO a unique ID. It is needed to apply for many government schemes and grants, so we register you there once your NGO is set up." },
    { q: "Can an NGO pay salaries to its staff?", a: "Yes. An NGO can pay reasonable salaries for work done. What it cannot do is pass profits or benefits to its founders or their families." },
  ];

  const officeFaq = office
    ? { q: "Where is your office?", a: "Our office is in Karaima Nagar, Kundrathur, open Monday to Saturday, 9 am to 7 pm. You can visit us or work with us over WhatsApp and email." }
    : { q: `Do you have an office in ${area}?`, a: `Our office is in Karaima Nagar, Kundrathur. NGOs in ${area} work with us over WhatsApp and email, and are welcome to visit us Monday to Saturday, 9 am to 7 pm.` };

  return {
    id,
    service: NGO_SERVICE,
    meta: {
      title: fitTitle("NGO Registration", area),
      description: fitDescription([
        `NGO registration in ${area} for every cause: trust, society or Section 8 company, with 12A, 80G, CSR-1 and NGO Darpan.`,
        `Register a trust, society or Section 8 company in ${area}. Deed or bylaws drafted, registration filed, 12A and 80G handled.`,
        `Start an NGO in ${area}: help choosing the structure, documents, registration and tax exemption approvals in one place.`,
      ], v),
    },
    hero: {
      headline: { line1: "NGO Registration", line2Before: "", accent: `in ${area}` },
      sub,
      badges: heroTrustPoints,
      whatsapp: `Hi National Filings, I want to register an NGO in ${area}. Can we talk?`,
    },
    illustration: {
      icon: "HeartHandshake",
      kicker,
      title: vary(["NGO Registered", "Trust Registered", "Society Registered", "Section 8 Licensed"], v),
      line: `Your ${area} NGO`,
      stamp: "80G approved",
      chips: [vary(["Objects drafted", "Deed registered", "Bylaws approved"], v), vary(["12A approved", "Darpan ID", "PAN issued"], v, 1), vary(["CSR-1 ready", "Bank account opened", "Donor receipts set up"], v, 2)],
      steps: ["Cause", "Structure", "Register", "12A/80G", "Darpan"],
    },

    benefitsSection: {
      title: vary([`Why register your NGO in ${area}`, `What registration gives an NGO in ${area}`, `The benefits of a registered NGO in ${area}`, `Why ${area} groups make their NGO official`], v),
      lead: vary([
        "Whatever your cause, a registered body lets you collect money openly, give donors receipts and work with partners.",
        "Good work often starts informally. Registration gives it a bank account, tax benefits and the trust of donors.",
        "A registered NGO can raise funds, sign agreements and apply for tax exemption and grants.",
      ], v, 1),
      cta: {
        title: vary(["Already doing the work?", "Not sure where to start?", "Ready to make it official?"], v),
        sub: "Tell us what your group does today. We'll suggest the right structure and what you need to register.",
        message: `Hi National Filings, our group in ${area} wants to register as an NGO. How do we start?`,
      },
    },
    benefits: pick(benefits, v, 8, 3),

    applicantsSection: {
      title: vary([`NGOs we register in ${area}`, `Every kind of NGO in ${area}`, `Causes we help ${area} NGOs register for`, `Who we work with in ${area}`], v, 2),
      lead: vary([
        "We register NGOs for every cause, large or small, new or already running.",
        "Whatever your cause, the registration steps are the same; the objects are what we tailor.",
        "From a handful of volunteers to an established organisation, we set up the right structure.",
      ], v),
    },
    applicants: pick(applicants, v, 8, 5),

    highlights: {
      eyebrow: "Choosing the structure",
      title: vary(highlightIntro, v),
      lead: "All three can get 12A and 80G. The difference is who controls the NGO, how new people join and how much filing it needs each year.",
      items: [
        { icon: "ScrollText", label: "Two or more trustees", title: "Public charitable trust", line: "A trust deed registered with the Sub-Registrar. Quick to set up and easy to control for a small founding group.", highlight: true },
        { icon: "Users", label: "Seven or more members", title: "Society", line: "Registered with the District Registrar under the Tamil Nadu Societies Registration Act, 1975. Members elect the committee." },
        { icon: "Building2", label: "Two or more directors", title: "Section 8 company", line: "Licensed and incorporated through the MCA. More filing each year, and the format many corporate donors prefer." },
        { icon: "BadgeCheck", label: "After any of the three", title: "12A, 80G and Darpan", line: "Tax exemption, donor approval and an NGO Darpan ID, applied for once the NGO is registered." },
      ],
    },

    documentsSection: {
      title: vary([`Documents to register an NGO in ${area}`, `What we need to register your ${area} NGO`, `Papers for NGO registration in ${area}`], v, 1),
      lead: "Most of this can be sent on WhatsApp. We draft the deed, bylaws or company documents ourselves.",
    },
    documents,
    documentsNote: {
      title: "Not sure which structure fits?",
      sub: "Send us a short description of your cause and founders. We'll reply with the structure we'd suggest and why.",
      message: `Hi National Filings, which NGO structure should we choose in ${area}?`,
    },

    processSection: {
      title: vary([`How we register an NGO in ${area}`, `NGO registration in ${area}, step by step`, `From idea to registered NGO in ${area}`], v),
      lead: office ? "You can meet us at our Kundrathur office or work with us over WhatsApp and email." : "Most of the work runs on WhatsApp and email, and you can also meet us at our Kundrathur office.",
      cta: {
        title: "Start with a short call",
        sub: "We'll ask about your cause, your founders and how the work will be funded.",
        message: `Hi National Filings, I'd like to register an NGO in ${area}. Can we have a call?`,
      },
    },
    steps,
    processNote: "Timelines are estimates and depend on appointment slots, the registering office and the tax department.",

    mistakesSection: {
      title: vary([`Mistakes we fix for NGOs in ${area}`, `Common NGO registration mistakes in ${area}`, `What delays NGO approvals in ${area}`], v, 2),
      lead: "Good intentions are never the problem. Trouble usually comes from the documents or how money is handled.",
    },
    mistakes: pick(mistakes, v, 4, 3),

    costSection: {
      title: vary([`NGO registration cost in ${area}`, `What it costs to register an NGO in ${area}`, `Fees for NGO registration in ${area}`], v),
      lead: "Government charges depend on the structure. Our fee depends on the work involved, and we confirm it in writing before we start.",
      cta: {
        title: "Ask for a written quote",
        sub: "Tell us the structure you prefer and whether you need 12A, 80G and CSR-1 as well.",
        message: `Hi National Filings, can I get a quote for NGO registration in ${area}?`,
      },
    },
    costs: [
      { icon: "Stamp", label: "As per Tamil Nadu rates", title: "Stamp duty and registration", line: "For a trust deed or society filing, set by the state's rates." },
      { icon: "Building2", label: "MCA fees", title: "Section 8 incorporation", line: "Government fees and stamp duty on the filing, plus directors' digital signatures.", highlight: true },
      { icon: "Landmark", label: "No government fee", title: "12A, 80G and CSR-1", line: "These applications are free to file. Our fee covers drafting and follow-up." },
      { icon: "FilePen", label: "Quoted upfront", title: "Our professional fee", line: "Depends on the structure, the number of founders and the approvals you want." },
    ],

    compliance: {
      eyebrow: "After registration",
      title: vary([`Keeping your ${area} NGO compliant`, `Yearly compliance for NGOs in ${area}`, `What a registered NGO in ${area} must do each year`], v, 1),
      lead: "These routines keep your tax approvals valid and your donors confident.",
      items: pick(compliance, v, 4, 1),
    },

    reasonsTitle: vary([`Why NGOs in ${area} choose National Filings`, `Why register your ${area} NGO with us`, `Why ${area} founders work with us`], v, 2),
    reasons: [
      { icon: "ScrollText", title: "Deeds drafted for approval", line: "Objects and clauses written so 12A and 80G aren't held up." },
      { icon: "Layers", title: "All three structures", line: "Trusts, societies and Section 8 companies under one roof." },
      { icon: "BadgeCheck", title: "Tax approvals included", line: "12A, 80G, CSR-1 and NGO Darpan handled after registration." },
      { icon: "MessageCircle", title: "WhatsApp updates", line: "Share documents and get status updates without visiting." },
      { icon: "MapPinned", title: office ? "Right here in Kundrathur" : "Office in Kundrathur", line: "Meet us Monday to Saturday, 9 am to 7 pm." },
      { icon: "Award", title: "Experience since 2012", line: "Registration and compliance work for Chennai clients." },
    ],

    faqTitle: vary([`NGO registration in ${area}: your questions`, `Questions about NGO registration in ${area}`, `NGO registration in ${area}: FAQs`], v),
    faqs: [...pick(faqPool, v, 6, 3), officeFaq],

    related: nearbyAreas(id),
    relatedTitle: `NGO registration in areas near ${area}`,

    final: {
      title: vary([`Register your NGO in ${area}`, `Give your cause a legal home in ${area}`, `Start your NGO in ${area} today`], v, 1),
      sub: "Tell us about your cause. We'll suggest the structure, draft the documents and take you through registration and tax approvals.",
      message: `Hi National Filings, I want to register an NGO in ${area}. Where do we start?`,
    },
    catalogue: [`Trust registration in ${area}`, `Society registration in ${area}`, `Section 8 company registration in ${area}`, `12A and 80G registration in ${area}`],
  };
}
