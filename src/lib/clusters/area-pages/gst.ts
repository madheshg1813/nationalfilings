import type { LicencePageData } from "../../licences/types";
import { heroTrustPoints } from "@/lib/proof";
import { GST_SERVICE, nearbyAreas } from "../shared";
import { type AreaInput, areaIndex, fitDescription, fitTitle, isOfficeArea, pick, vary } from "./kit";

/**
 * Generic GST consultant page for one area (P2-A1 to P2-A12). Covers every business that deals with GST: traders,
 * manufacturers, service providers, online sellers, exporters, professionals and more. No niche audience.
 *
 * Facts (CGST Act, 2017; as on the GST pillar and cluster pages):
 * - Registration limit: ₹40 lakh for persons exclusively supplying goods (Notification 10/2019-CT); ₹20 lakh for others in
 *   Tamil Nadu. Some must register regardless of turnover, e.g. interstate suppliers of goods and e-commerce sellers of goods.
 * - Returns: GSTR-1 and GSTR-3B monthly, or quarterly under QRMP for turnover up to ₹5 crore with monthly tax payment;
 *   GSTR-9 annual return; composition taxpayers file CMP-08 quarterly and GSTR-4 yearly.
 * - Input tax credit is claimed against the supplier invoices reflected in GSTR-2B; credit used for exempt supplies is reversed.
 * - Exports of services are zero-rated and can be made under a Letter of Undertaking (Form RFD-11), renewed every year.
 * - Late returns attract a late fee, and late tax payment attracts interest.
 * No professional fee figures; timelines are estimates.
 */
export function gstAreaPage({ id, area, kicker, sub }: AreaInput): LicencePageData {
  const v = areaIndex(id);
  const office = isOfficeArea(area);

  const benefits = [
    { icon: "BadgeCheck", title: "A valid GSTIN", line: "Registration in the right category, with the correct business details and codes." },
    { icon: "CalendarCheck", title: "Returns filed on time", line: "GSTR-1, GSTR-3B and annual returns filed before every due date." },
    { icon: "Wallet", title: "Every rupee of input credit", line: "Purchases matched with GSTR-2B so you claim all the credit you are due." },
    { icon: "ShieldCheck", title: "No late fees or interest", line: "Reminders and timely payment keep penalties away." },
    { icon: "Gavel", title: "Notices handled", line: "Clear, documented replies to GST notices and scrutiny." },
    { icon: "Globe", title: "Exports without tax", line: "LUT filed each year so you can export services without paying IGST upfront." },
    { icon: "ReceiptText", title: "Correct invoices", line: "Right GST rates, HSN or SAC codes and invoice formats." },
    { icon: "RefreshCw", title: "Refunds tracked", line: "Refund claims filed and followed up until the money arrives." },
    { icon: "ShoppingCart", title: "Ready to sell online", line: "GST set up for marketplaces and online selling." },
    { icon: "Handshake", title: "Buyers trust you", line: "Customers can claim input credit on your invoices only when your filings are up to date." },
  ];

  const applicants = [
    { icon: "Store", title: "Shops and traders", line: "Retailers, wholesalers and distributors." },
    { icon: "Factory", title: "Manufacturers", line: "Factories, workshops and job-work units." },
    { icon: "Laptop", title: "IT and service businesses", line: "Software, consulting, marketing and agencies." },
    { icon: "ShoppingCart", title: "E-commerce sellers", line: "Sellers on marketplaces and their own websites." },
    { icon: "UtensilsCrossed", title: "Restaurants and caterers", line: "Dine-in, takeaway, cloud kitchens and catering." },
    { icon: "HardHat", title: "Contractors and builders", line: "Works contracts, construction and real estate." },
    { icon: "Truck", title: "Transport and logistics", line: "Goods transport, couriers and warehousing." },
    { icon: "Globe", title: "Exporters and importers", line: "Export of goods and services, with LUT and refunds." },
    { icon: "Stethoscope", title: "Clinics and labs", line: "Healthcare businesses with taxable sales alongside exempt services." },
    { icon: "Home", title: "Property owners", line: "Commercial rental income that needs GST." },
    { icon: "UserRound", title: "Freelancers and professionals", line: "Consultants, designers and other independent professionals." },
    { icon: "Rocket", title: "New businesses", line: "First-time registration and setting up invoicing." },
  ];

  const documents = [
    { icon: "IdCard", title: "For the owner or partners", items: ["PAN card", "Aadhaar card", "Photograph", "Mobile number and email"], hint: vary(["Aadhaar authentication is done by OTP; some applicants are asked for a biometric visit.", "For a company or LLP, the same is needed for the authorised signatory.", "Everything can be shared on WhatsApp."], v) },
    { icon: "Home", title: "For the place of business", items: ["Rent agreement or ownership proof", "Recent electricity bill", "No-objection letter from the owner"], hint: vary([`A home in ${area} can be the place of business.`, "Each additional place of business needs its own proof.", "The address must match the bill exactly."], v, 1) },
    { icon: "Banknote", title: "For the business", items: ["Bank account details", "What you sell and to whom", "Incorporation certificate, if a company or LLP"], hint: vary(["We pick the right HSN or SAC codes for what you sell.", "We advise whether composition or regular scheme suits you.", "Existing invoices help us set up your returns correctly."], v, 2) },
  ];

  const steps = [
    { title: vary(["Understand your business", "Review your sales", "Map your supplies"], v), time: "Day 1", sub: "What you sell, where, and whether you need to register." },
    { title: vary(["Choose the scheme", "Regular or composition", "Pick the registration type"], v, 1), time: "Day 1-2", sub: "Regular or composition scheme, and monthly or quarterly returns." },
    { title: vary(["File the application", "Apply for GSTIN", "Submit GST REG-01"], v, 2), time: "1-2 days", sub: "Application filed with Aadhaar authentication." },
    { title: vary(["GSTIN issued", "Registration approved", "Certificate received"], v), time: "Usually 3-7 working days", sub: "Longer if the officer raises a query or orders a site visit." },
    { title: vary(["Returns every month", "Ongoing filing", "Stay compliant"], v, 1), time: "Ongoing", sub: "GSTR-1, GSTR-3B, payment and credit checks, every period." },
  ];

  const mistakes = [
    { icon: "Wallet", title: "Credit claimed without a match", problem: "Input credit claimed on invoices your supplier never filed gets reversed with interest.", fix: "We match every purchase with GSTR-2B before filing." },
    { icon: "CalendarClock", title: "Late or missed returns", problem: "Late fees build up and a long gap can lead to cancellation of the GSTIN.", fix: "Reminders and filing before every due date." },
    { icon: "Percent", title: "Wrong GST rate or code", problem: "A wrong HSN or SAC code leads to short payment and notices.", fix: "We check rates and codes for everything you sell." },
    { icon: "Layers", title: "Wrong scheme chosen", problem: "Composition suits some businesses but blocks interstate sales and input credit.", fix: "We compare both schemes for your business." },
    { icon: "Gavel", title: "Notices ignored", problem: "An unanswered notice can turn into a demand with interest and penalty.", fix: "We reply on time with reconciled records." },
    { icon: "FileWarning", title: "Sales figures that don't match", problem: "Differences between GSTR-1 and GSTR-3B trigger scrutiny.", fix: "Both returns are reconciled every period." },
    { icon: "Globe", title: "Exporting without an LUT", problem: "Without an LUT, IGST must be paid on exports and claimed back as a refund.", fix: "We file the LUT at the start of each year." },
    { icon: "ReceiptText", title: "Invoices missing details", problem: "Invoices without GSTIN, codes or place of supply cause problems for your buyers.", fix: "We set up a compliant invoice format." },
  ];

  const compliance = [
    { icon: "CalendarCheck", label: "Monthly or quarterly", title: "GSTR-1", line: "Details of your sales, by the due date for your filing frequency." },
    { icon: "ReceiptIndianRupee", label: "Monthly or quarterly", title: "GSTR-3B and payment", line: "Summary return with tax paid and input credit claimed.", highlight: true },
    { icon: "SearchCheck", label: "Every year", title: "Annual return", line: "GSTR-9 summarising the year, with reconciliation where required." },
    { icon: "Globe", label: "Every year", title: "LUT for exporters", line: "Letter of Undertaking renewed before the first export of the year." },
    { icon: "Calculator", label: "Composition", title: "CMP-08 and GSTR-4", line: "Quarterly statement and annual return under the composition scheme." },
    { icon: "Wallet", label: "Every period", title: "Credit reconciliation", line: "Purchases matched with GSTR-2B before credit is claimed." },
  ];

  const faqPool = [
    { q: `Do I need GST registration for my business in ${area}?`, a: "In Tamil Nadu, registration is required once turnover crosses ₹40 lakh for businesses supplying only goods, or ₹20 lakh for others. Some businesses must register regardless of turnover, such as interstate suppliers of goods and sellers of goods on e-commerce platforms." },
    { q: "How long does GST registration take?", a: "Usually 3 to 7 working days after the application, if no query is raised. It can take longer if the officer asks for clarification or a site visit." },
    { q: "Monthly or quarterly returns: which should I choose?", a: "Businesses with turnover up to ₹5 crore can opt for quarterly returns under the QRMP scheme, paying tax monthly. Monthly filing can suit businesses whose buyers want their credit quickly." },
    { q: "What is the composition scheme?", a: "A simpler scheme for small businesses: tax is paid at a fixed rate on turnover with quarterly filing, but without input credit or interstate sales. We check whether it suits you." },
    { q: "Can I claim GST paid on my purchases?", a: "Yes, as input tax credit, when the purchase is for business use, you hold a valid invoice and the supplier has reported it so it shows in your GSTR-2B." },
    { q: "What happens if I file returns late?", a: "A late fee is charged for each day of delay, and interest applies on tax paid late. A long gap can also lead to cancellation of registration." },
    { q: "I received a GST notice. What should I do?", a: "Don't ignore it. Note the reply date, then let us review it. We reconcile your records and file a clear reply with supporting documents." },
    { q: "Do I need GST for export of services?", a: "Exports of services are zero-rated. Filing a Letter of Undertaking lets you export without paying IGST upfront." },
    { q: "Can I cancel my GST registration?", a: "Yes, if you close the business or fall below the limit. All returns must be filed first, and a final return is filed after cancellation." },
    { q: "Can I register for GST from home?", a: "Yes. A residential address can be the place of business, with ownership or rent proof and an electricity bill." },
  ];

  const officeFaq = office
    ? { q: "Where is your office?", a: "Our office is in Karaima Nagar, Kundrathur, open Monday to Saturday, 9 am to 7 pm. You can visit us or work with us over WhatsApp and email." }
    : { q: `Do you have an office in ${area}?`, a: `Our office is in Karaima Nagar, Kundrathur. Businesses in ${area} work with us over WhatsApp and email, and are welcome to visit us Monday to Saturday, 9 am to 7 pm.` };

  return {
    id,
    service: GST_SERVICE,
    meta: {
      title: fitTitle("GST Consultant", area),
      description: fitDescription([
        `GST consultant in ${area} for every business: registration, GSTR-1 and GSTR-3B filing, input credit, notices and refunds.`,
        `GST registration and return filing in ${area}. Monthly or quarterly returns, credit reconciliation and notice replies handled.`,
        `Complete GST services in ${area}: new registration, returns, annual return, LUT for exports and replies to GST notices.`,
      ], v),
    },
    hero: {
      headline: { line1: "GST Consultant", line2Before: "", accent: `in ${area}` },
      sub,
      badges: heroTrustPoints,
      whatsapp: `Hi National Filings, I need help with GST for my business in ${area}. Can we talk?`,
    },
    illustration: {
      icon: "ReceiptIndianRupee",
      kicker,
      title: vary(["GSTIN Issued", "GSTR-3B Filed", "GSTR-1 Filed", "Returns Up to Date"], v),
      line: `Your ${area} Business`,
      stamp: "Filed on time",
      chips: [vary(["Credit matched", "HSN codes checked", "Invoices compliant"], v), vary(["No late fee", "Tax paid", "GSTR-2B reconciled"], v, 1), vary(["LUT filed", "Notice replied", "Annual return ready"], v, 2)],
      steps: ["Review", "Register", "Invoice", "File", "Reconcile"],
    },

    benefitsSection: {
      title: vary([`Why ${area} businesses need a GST consultant`, `What our GST service gives ${area} businesses`, `GST handled right for ${area} businesses`, `The benefits of expert GST help in ${area}`], v),
      lead: vary([
        "Whatever you sell, GST has to be registered, filed and reconciled correctly. We take that work off your hands.",
        "GST mistakes are costly: lost credit, late fees and notices. Regular, careful filing avoids all three.",
        "From your first GSTIN to every monthly return, we keep your business compliant.",
      ], v, 1),
      cta: {
        title: vary(["Behind on returns?", "New to GST?", "Want GST off your plate?"], v),
        sub: "Tell us about your business and where your GST stands today. We'll tell you what needs doing.",
        message: `Hi National Filings, I need help with GST in ${area}. Where do I start?`,
      },
    },
    benefits: pick(benefits, v, 8, 3),

    applicantsSection: {
      title: vary([`Businesses we handle GST for in ${area}`, `GST help for every business in ${area}`, `Who we file GST for in ${area}`, `From shops to exporters in ${area}`], v, 2),
      lead: vary([
        "We handle GST for every kind of business, small or large, new or established.",
        "Whatever your trade, we set up your GST correctly and keep it on track.",
        "Goods or services, local or interstate, we take care of your GST.",
      ], v),
    },
    applicants: pick(applicants, v, 8, 5),

    highlights: {
      eyebrow: "What we handle",
      title: vary([`Our GST services in ${area}`, `Complete GST support in ${area}`, `Every GST task, handled in ${area}`, `GST work we take on in ${area}`], v),
      lead: "One team for registration, returns, reconciliation and notices.",
      items: [
        { icon: "BadgeCheck", label: "New businesses", title: "GST registration", line: "The right scheme, category and codes, with the application filed and followed up.", highlight: true },
        { icon: "CalendarCheck", label: "Every period", title: "Return filing", line: "GSTR-1 and GSTR-3B, monthly or quarterly, plus the annual return." },
        { icon: "Wallet", label: "Every period", title: "Credit reconciliation", line: "Purchases matched with GSTR-2B so credit is claimed correctly." },
        { icon: "Gavel", label: "When needed", title: "Notices, refunds and cancellation", line: "Replies to notices, refund claims, amendments and closing a registration." },
      ],
    },

    documentsSection: {
      title: vary([`Documents for GST registration in ${area}`, `What we need for your ${area} GST registration`, `Papers for GST in ${area}`], v, 1),
      lead: "Most of this can be shared on WhatsApp. We fill in and file the application for you.",
    },
    documents,
    documentsNote: {
      title: "Already registered?",
      sub: "Share your GSTIN and recent returns. We'll review where things stand and what needs fixing.",
      message: `Hi National Filings, I'm already registered for GST in ${area}. Can you take over my filings?`,
    },

    processSection: {
      title: vary([`How we handle GST in ${area}`, `GST registration and filing in ${area}, step by step`, `From registration to returns in ${area}`], v),
      lead: office ? "Visit our Kundrathur office or send everything on WhatsApp." : "Everything runs online, and you can also meet us at our Kundrathur office.",
      cta: {
        title: "Start with a short call",
        sub: "We'll ask what you sell, your turnover and how you invoice today.",
        message: `Hi National Filings, I'd like help with GST in ${area}. Can we have a call?`,
      },
    },
    steps,
    processNote: "Timelines are estimates and depend on the GST department's processing.",

    mistakesSection: {
      title: vary([`GST mistakes we fix for ${area} businesses`, `Common GST mistakes in ${area}`, `What leads to GST notices in ${area}`], v, 2),
      lead: "Most GST trouble comes from small, repeated errors in filing and reconciliation.",
    },
    mistakes: pick(mistakes, v, 4, 3),

    costSection: {
      title: vary([`GST consultant fees in ${area}`, `What GST services cost in ${area}`, `GST filing charges in ${area}`], v),
      lead: "There is no government fee to register for GST. Our fee depends on your filing frequency and volume, confirmed in writing upfront.",
      cta: {
        title: "Ask for a written quote",
        sub: "Tell us your turnover, number of invoices and how often you file.",
        message: `Hi National Filings, can I get a quote for GST services in ${area}?`,
      },
    },
    costs: [
      { icon: "Landmark", label: "No government fee", title: "GST registration", line: "Applying for a GSTIN is free. Our fee covers the application and follow-up." },
      { icon: "CalendarCheck", label: "Monthly or quarterly", title: "Return filing", line: "A fixed fee per period, based on the number of invoices.", highlight: true },
      { icon: "SearchCheck", label: "Every year", title: "Annual return", line: "Quoted separately, based on your turnover and records." },
      { icon: "Gavel", label: "Case by case", title: "Notices and refunds", line: "Quoted once we have seen the notice or claim." },
    ],

    compliance: {
      eyebrow: "Every period",
      title: vary([`Staying GST compliant in ${area}`, `Your GST calendar in ${area}`, `What a registered ${area} business files`], v, 1),
      lead: "These filings keep your GSTIN active and your buyers' credit flowing.",
      items: pick(compliance, v, 4, 1),
    },

    reasonsTitle: vary([`Why ${area} businesses choose us for GST`, `Why trust us with your ${area} GST`, `Why ${area} traders work with us`], v, 2),
    reasons: [
      { icon: "Wallet", title: "Credit checked every period", line: "Purchases matched with GSTR-2B before filing." },
      { icon: "CalendarClock", title: "Reminders before due dates", line: "No missed returns or late fees." },
      { icon: "Gavel", title: "Notice support", line: "Clear, documented replies when the department writes." },
      { icon: "MessageCircle", title: "WhatsApp updates", line: "Send invoices and get confirmations on WhatsApp." },
      { icon: "MapPinned", title: office ? "Right here in Kundrathur" : "Office in Kundrathur", line: "Meet us Monday to Saturday, 9 am to 7 pm." },
      { icon: "Award", title: "Experience since 2012", line: "Tax and compliance work for Chennai businesses." },
    ],

    faqTitle: vary([`GST in ${area}: your questions`, `Questions about GST services in ${area}`, `GST consultant in ${area}: FAQs`], v),
    faqs: [...pick(faqPool, v, 6, 3), officeFaq],

    related: nearbyAreas(id),
    relatedTitle: `GST consultants in areas near ${area}`,

    final: {
      title: vary([`Get your GST sorted in ${area}`, `Hand over your GST in ${area}`, `GST help for your ${area} business`], v, 1),
      sub: "Tell us about your business. We'll register you, file your returns and keep your GST on track.",
      message: `Hi National Filings, I need a GST consultant in ${area}. Where do we start?`,
    },
    catalogue: [`GST registration in ${area}`, `GST return filing in ${area}`, `GST notice reply in ${area}`, `GST annual return in ${area}`],
  };
}
