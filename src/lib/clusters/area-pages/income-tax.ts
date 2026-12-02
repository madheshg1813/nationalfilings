import type { LicencePageData } from "../../licences/types";
import { heroTrustPoints } from "@/lib/proof";
import { INCOME_TAX_SERVICE, nearbyAreas } from "../shared";
import { type AreaInput, areaIndex, fitDescription, fitTitle, isOfficeArea, pick, vary } from "./kit";

/**
 * Generic income tax consultant page for one area (P3-A1 to P3-A12). Covers every taxpayer: salaried people, pensioners,
 * professionals, business owners, landlords, investors, firms and companies. No niche audience.
 *
 * Facts (checked Nov 2026, carried over from the earlier area pages):
 * - The Income-tax Act, 2025 applies from 1 April 2026 (tax year 2026-27); returns filed during 2026 for FY 2025-26 still
 *   follow the 1961 Act.
 * - Due dates: ITR-1 and ITR-2 by 31 July; non-audit business and professional returns by 31 August (Finance Act 2026);
 *   audit cases by 31 October. Revised returns allowed until 31 March.
 * - Advance tax in four instalments (15 June, 15 September, 15 December, 15 March); under the presumptive scheme, the whole
 *   amount by 15 March.
 * - Presumptive taxation for professionals: 50% of gross receipts deemed profit, within the receipts limit.
 * - The new tax regime is the default; the old regime with its deductions can still be chosen where allowed.
 * No professional fee figures; timelines are estimates.
 */
export function incomeTaxAreaPage({ id, area, kicker, sub }: AreaInput): LicencePageData {
  const v = areaIndex(id);
  const office = isOfficeArea(area);

  const benefits = [
    { icon: "FileCheck2", title: "The right ITR form", line: "Your return filed on the correct form for your income, the first time." },
    { icon: "Percent", title: "Every deduction claimed", line: "Eligible deductions and exemptions checked, under the regime that saves you more." },
    { icon: "SearchCheck", title: "Matched with AIS and 26AS", line: "Your return reconciled with the department's records before filing." },
    { icon: "RefreshCw", title: "Faster refunds", line: "Accurate returns and follow-up so refunds aren't held up." },
    { icon: "CalendarCheck", title: "Filed before the due date", line: "No late fee, no loss of carry-forward of losses." },
    { icon: "Gavel", title: "Notices handled", line: "Clear replies to intimations, defective return notices and scrutiny." },
    { icon: "Calculator", title: "Tax planning", line: "Advice before the year ends, so you pay what is due and not more." },
    { icon: "Coins", title: "Advance tax worked out", line: "Instalments calculated and paid on time to avoid interest." },
    { icon: "ReceiptText", title: "TDS returns for employers", line: "Quarterly TDS returns and certificates for businesses that deduct tax." },
    { icon: "ShieldCheck", title: "Records for loans and visas", line: "Filed returns that banks and embassies accept as proof of income." },
  ];

  const applicants = [
    { icon: "Briefcase", title: "Salaried employees", line: "Salary, perquisites, house rent and investments." },
    { icon: "UserRound", title: "Pensioners and senior citizens", line: "Pension, interest income and refunds." },
    { icon: "Stethoscope", title: "Doctors and professionals", line: "Fees, presumptive income and books of account." },
    { icon: "Store", title: "Traders and shop owners", line: "Business income, books and audit where needed." },
    { icon: "Laptop", title: "Freelancers and consultants", line: "Income from clients in India and abroad." },
    { icon: "Home", title: "Landlords", line: "Rental income and capital gains on property sales." },
    { icon: "TrendingUp", title: "Investors and traders", line: "Shares, mutual funds, F&O and crypto income." },
    { icon: "Building2", title: "Companies and LLPs", line: "Company returns, audit coordination and advance tax." },
    { icon: "Users", title: "Partnership firms", line: "Firm returns and partners' remuneration." },
    { icon: "Globe", title: "NRIs and foreign income", line: "Residential status, foreign assets and tax relief." },
    { icon: "HeartHandshake", title: "Trusts and NGOs", line: "Returns for registered non-profits." },
    { icon: "Rocket", title: "First-time filers", line: "Your first return, explained step by step." },
  ];

  const documents = [
    { icon: "IdCard", title: "Basic details", items: ["PAN card", "Aadhaar card", "Bank account details", "Income tax portal login, if you have one"], hint: vary(["We can help you set up the portal login if needed.", "Everything can be shared on WhatsApp.", "Pre-validating your bank account speeds up refunds."], v) },
    { icon: "FileText", title: "Income proofs", items: ["Form 16 from your employer", "Interest certificates", "Capital gains statements", "Business or professional receipts"], hint: vary(["Send what you have; we check the rest against AIS.", "For a business, we also need your books or bank statements.", "Rental agreements help if you have house property income."], v, 1) },
    { icon: "Percent", title: "Deductions and taxes paid", items: ["Investment and insurance proofs", "Home loan certificate", "Advance tax or self-assessment challans"], hint: vary(["We compare the old and new regimes before choosing.", "Donation receipts count if the regime allows them.", "TDS shown in 26AS is checked line by line."], v, 2) },
  ];

  const steps = [
    { title: vary(["Collect your documents", "Gather your papers", "Share your details"], v), time: "Day 1", sub: "Income proofs, deductions and taxes already paid." },
    { title: vary(["Check against AIS and 26AS", "Reconcile with the department", "Match your records"], v, 1), time: "1-2 days", sub: "Every income and TDS entry compared with the department's data." },
    { title: vary(["Compute your tax", "Choose the regime", "Work out the tax"], v, 2), time: "1-2 days", sub: "Old and new regimes compared, and the lower one chosen where allowed." },
    { title: vary(["Review with you", "Confirm the figures", "Approve the return"], v), time: "Same day", sub: "We explain the computation before anything is filed." },
    { title: vary(["File and verify", "Filed and e-verified", "Submit the return"], v, 1), time: "Before the due date", sub: "Return filed and e-verified, and refunds tracked." },
  ];

  const mistakes = [
    { icon: "FileWarning", title: "Income missing from the return", problem: "Interest, dividends or capital gains left out lead to a mismatch notice.", fix: "We check AIS and 26AS before filing." },
    { icon: "FileCheck2", title: "Wrong ITR form", problem: "Filing on the wrong form makes the return defective.", fix: "We choose the form based on all your income sources." },
    { icon: "CalendarClock", title: "Filing after the due date", problem: "A late return attracts a fee and may lose some benefits.", fix: "We file before the due date and remind you early." },
    { icon: "Coins", title: "Advance tax skipped", problem: "Not paying advance tax leads to interest charges.", fix: "We calculate and remind you of each instalment." },
    { icon: "ShieldAlert", title: "Return not verified", problem: "A return that isn't e-verified in time is treated as not filed.", fix: "We complete e-verification with you." },
    { icon: "Percent", title: "Choosing the wrong regime", problem: "Picking a regime without comparing can cost you money.", fix: "We compare both and explain the difference." },
    { icon: "Globe", title: "Foreign assets not reported", problem: "Foreign accounts or shares not disclosed can attract heavy penalties.", fix: "We report foreign assets and income in the right schedule." },
    { icon: "Gavel", title: "Notices left unanswered", problem: "An unanswered notice can become a demand with interest.", fix: "We reply on time with supporting documents." },
  ];

  const compliance = [
    { icon: "CalendarCheck", label: "31 July", title: "Individual returns", line: "ITR-1 and ITR-2 for salaried and other non-business taxpayers." },
    { icon: "Briefcase", label: "31 August", title: "Business returns", line: "Business and professional returns that don't need an audit.", highlight: true },
    { icon: "SearchCheck", label: "31 October", title: "Audit cases", line: "Returns that need a tax audit, and company returns." },
    { icon: "Coins", label: "Four instalments", title: "Advance tax", line: "15 June, 15 September, 15 December and 15 March." },
    { icon: "ReceiptText", label: "Every quarter", title: "TDS returns", line: "For businesses that deduct tax from salaries, rent or payments." },
    { icon: "RefreshCw", label: "Until 31 March", title: "Revised returns", line: "Corrections to a filed return, within the allowed window." },
  ];

  const faqPool = [
    { q: `Who needs to file an income tax return in ${area}?`, a: "Anyone whose income is above the basic exemption limit must file. Filing is also useful below the limit, to claim a refund of TDS or to have proof of income for loans and visas." },
    { q: "What is the due date for filing my return?", a: "ITR-1 and ITR-2 are due by 31 July. Business and professional returns without an audit are due by 31 August, and audit cases by 31 October." },
    { q: "Old regime or new regime: which is better?", a: "It depends on your deductions. The new regime has lower rates but fewer deductions and is the default. We calculate your tax both ways and choose the lower one where you are allowed to." },
    { q: "I got an income tax notice. What should I do?", a: "Note the reply date and send it to us. Most notices ask about a mismatch or missing information, and a timely, documented reply usually settles them." },
    { q: "How long does a refund take?", a: "Refunds are usually issued a few weeks after the return is processed. Accurate returns and a pre-validated bank account help avoid delays." },
    { q: "Do I need to pay advance tax?", a: "If your tax for the year, after TDS, is ₹10,000 or more, you pay advance tax in four instalments. Salaried people with all tax deducted usually don't." },
    { q: "Can I file a return for previous years?", a: "A missed or incorrect return can often be corrected with a revised, belated or updated return, depending on the year and situation. We check what is allowed for you." },
    { q: "What changed with the Income-tax Act, 2025?", a: "The new Act applies from tax year 2026-27, with renumbered sections and new form numbers. Returns for FY 2025-26 still follow the old Act." },
    { q: "Do you handle returns for businesses and companies?", a: "Yes. We prepare returns for proprietors, firms, LLPs and companies, coordinate with your auditor and handle advance tax and TDS returns." },
    { q: "What documents do I need to file my return?", a: "PAN, Aadhaar, bank details, Form 16 or income proofs, and proofs of deductions and taxes paid. We check the rest against your AIS." },
  ];

  const officeFaq = office
    ? { q: "Where is your office?", a: "Our office is in Karaima Nagar, Kundrathur, open Monday to Saturday, 9 am to 7 pm. You can visit us or work with us over WhatsApp and email." }
    : { q: `Do you have an office in ${area}?`, a: `Our office is in Karaima Nagar, Kundrathur. Taxpayers in ${area} work with us over WhatsApp and email, and are welcome to visit us Monday to Saturday, 9 am to 7 pm.` };

  return {
    id,
    service: INCOME_TAX_SERVICE,
    meta: {
      title: fitTitle("Income Tax Consultant", area),
      description: fitDescription([
        `Income tax consultant in ${area} for every taxpayer: ITR filing, tax planning, advance tax, refunds and notice replies.`,
        `File your income tax return in ${area}. Salaried, business, professional and capital gains returns, checked against AIS.`,
        `Income tax help in ${area}: returns for individuals, firms and companies, TDS returns, refunds and replies to notices.`,
      ], v),
    },
    hero: {
      headline: { line1: "Income Tax Consultant", line2Before: "", accent: `in ${area}` },
      sub,
      badges: heroTrustPoints,
      whatsapp: `Hi National Filings, I need help with my income tax return in ${area}. Can we talk?`,
    },
    illustration: {
      icon: "IndianRupee",
      kicker,
      title: vary(["ITR Filed", "Return Verified", "Refund Tracked", "Tax Computed"], v),
      line: `Your ${area} Return`,
      stamp: "Filed on time",
      chips: [vary(["AIS matched", "26AS checked", "Form 16 reviewed"], v), vary(["Regime compared", "Deductions claimed", "Advance tax paid"], v, 1), vary(["E-verified", "Refund on track", "Notice replied"], v, 2)],
      steps: ["Collect", "Match", "Compute", "Review", "File"],
    },

    benefitsSection: {
      title: vary([`Why file with an income tax consultant in ${area}`, `What our tax service gives ${area} taxpayers`, `Income tax done right in ${area}`, `The benefits of expert tax help in ${area}`], v),
      lead: vary([
        "Whatever your income, a correct return saves tax, avoids notices and gets your refund faster.",
        "Small mistakes in a return lead to notices and delays. Careful filing avoids them.",
        "From a single salary to a growing business, we make sure your return is right.",
      ], v, 1),
      cta: {
        title: vary(["Not filed yet?", "Got a notice?", "Want to save tax?"], v),
        sub: "Tell us about your income this year. We'll tell you what you need to file and what you can claim.",
        message: `Hi National Filings, I need to file my income tax return in ${area}. Can you help?`,
      },
    },
    benefits: pick(benefits, v, 8, 3),

    applicantsSection: {
      title: vary([`Taxpayers we help in ${area}`, `Income tax help for everyone in ${area}`, `Who we file returns for in ${area}`, `From salaries to businesses in ${area}`], v, 2),
      lead: vary([
        "We file returns for every kind of taxpayer, from first-time filers to companies.",
        "Whatever your source of income, we prepare and file your return correctly.",
        "Individuals, families and businesses all get the same careful review.",
      ], v),
    },
    applicants: pick(applicants, v, 8, 5),

    highlights: {
      eyebrow: "What we handle",
      title: vary([`Our income tax services in ${area}`, `Complete income tax support in ${area}`, `Every tax task, handled in ${area}`, `Tax work we take on in ${area}`], v),
      lead: "One team for returns, planning, advance tax, TDS and notices.",
      items: [
        { icon: "FileCheck2", label: "Every year", title: "Return filing", line: "ITRs for individuals, firms and companies, checked against AIS and 26AS.", highlight: true },
        { icon: "Calculator", label: "Through the year", title: "Tax planning and advance tax", line: "Regime comparison, deductions and advance tax instalments." },
        { icon: "ReceiptText", label: "Every quarter", title: "TDS returns", line: "For businesses deducting tax from salaries, rent and payments." },
        { icon: "Gavel", label: "When needed", title: "Notices and refunds", line: "Replies to notices, revised returns and refund follow-up." },
      ],
    },

    documentsSection: {
      title: vary([`Documents for ITR filing in ${area}`, `What we need to file your ${area} return`, `Papers for your income tax return in ${area}`], v, 1),
      lead: "Most of this can be shared on WhatsApp. We prepare and file the return for you.",
    },
    documents,
    documentsNote: {
      title: "Not sure what to send?",
      sub: "Tell us your sources of income. We'll send a checklist made for you.",
      message: `Hi National Filings, what documents do I need for my income tax return in ${area}?`,
    },

    processSection: {
      title: vary([`How we file your return in ${area}`, `Income tax filing in ${area}, step by step`, `From documents to refund in ${area}`], v),
      lead: office ? "Visit our Kundrathur office or send everything on WhatsApp." : "Everything runs online, and you can also meet us at our Kundrathur office.",
      cta: {
        title: "Start with a short call",
        sub: "We'll ask about your income, investments and taxes already paid.",
        message: `Hi National Filings, I'd like help with income tax in ${area}. Can we have a call?`,
      },
    },
    steps,
    processNote: "Refund and processing times depend on the income tax department.",

    mistakesSection: {
      title: vary([`Tax mistakes we fix for ${area} taxpayers`, `Common income tax mistakes in ${area}`, `What leads to tax notices in ${area}`], v, 2),
      lead: "Most income tax trouble comes from missed income, wrong forms or late filing.",
    },
    mistakes: pick(mistakes, v, 4, 3),

    costSection: {
      title: vary([`Income tax filing fees in ${area}`, `What tax filing costs in ${area}`, `Income tax consultant charges in ${area}`], v),
      lead: "Our fee depends on your income sources and the work involved, and we confirm it in writing before we start.",
      cta: {
        title: "Ask for a written quote",
        sub: "Tell us your sources of income and whether you need advance tax or TDS help.",
        message: `Hi National Filings, can I get a quote for income tax filing in ${area}?`,
      },
    },
    costs: [
      { icon: "FileCheck2", label: "Per return", title: "Individual returns", line: "Based on your income sources: salary, property, capital gains or business." },
      { icon: "Briefcase", label: "Per return", title: "Business and company returns", line: "Based on turnover, books and audit requirements.", highlight: true },
      { icon: "ReceiptText", label: "Per quarter", title: "TDS returns", line: "Based on the number of deductees." },
      { icon: "Gavel", label: "Case by case", title: "Notices", line: "Quoted once we have seen the notice." },
    ],

    compliance: {
      eyebrow: "Key dates",
      title: vary([`Income tax dates for ${area} taxpayers`, `Your tax calendar in ${area}`, `Deadlines to remember in ${area}`], v, 1),
      lead: "Filing and paying on time avoids late fees and interest.",
      items: pick(compliance, v, 4, 1),
    },

    reasonsTitle: vary([`Why ${area} taxpayers choose us`, `Why trust us with your ${area} return`, `Why ${area} families and businesses file with us`], v, 2),
    reasons: [
      { icon: "SearchCheck", title: "Checked against AIS", line: "Every return reconciled with the department's data." },
      { icon: "Percent", title: "Both regimes compared", line: "You pay the lower tax where the law allows." },
      { icon: "Gavel", title: "Notice support", line: "Help when the department writes to you." },
      { icon: "MessageCircle", title: "WhatsApp updates", line: "Send documents and get confirmations on WhatsApp." },
      { icon: "MapPinned", title: office ? "Right here in Kundrathur" : "Office in Kundrathur", line: "Meet us Monday to Saturday, 9 am to 7 pm." },
      { icon: "Award", title: "Experience since 2012", line: "Tax and compliance work for Chennai clients." },
    ],

    faqTitle: vary([`Income tax in ${area}: your questions`, `Questions about tax filing in ${area}`, `Income tax consultant in ${area}: FAQs`], v),
    faqs: [...pick(faqPool, v, 6, 3), officeFaq],

    related: nearbyAreas(id),
    relatedTitle: `Income tax consultants in areas near ${area}`,

    final: {
      title: vary([`File your income tax return in ${area}`, `Get your taxes sorted in ${area}`, `Income tax help for ${area} taxpayers`], v, 1),
      sub: "Tell us about your income. We'll prepare, check and file your return, and help if the department writes to you.",
      message: `Hi National Filings, I need an income tax consultant in ${area}. Where do we start?`,
    },
    catalogue: [`Income tax return filing in ${area}`, `Tax planning in ${area}`, `TDS return filing in ${area}`, `Income tax notice reply in ${area}`],
  };
}
