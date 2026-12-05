import type { LicencePageData } from "../../licences/types";
import { heroTrustPoints } from "@/lib/proof";
import { TRADEMARK_SERVICE, nearbyAreas } from "../shared";
import { type AreaInput, areaIndex, fitDescription, fitTitle, isOfficeArea, pick, vary } from "./kit";

/**
 * Generic trademark registration page for one area (P5-A1 to P5-A12). Covers every kind of brand owner: shops, startups,
 * manufacturers, service businesses, online sellers, professionals and creators. No niche audience.
 *
 * Facts (same as the trademark pillar, src/lib/trademark.ts):
 * - Trade Marks Act, 1999. Application filed online with the Trade Marks Registry; ™ can be used from filing, ® only after
 *   registration. 45 classes: 1-34 goods, 35-45 services. Protection is only in the classes filed. One registration covers
 *   all of India; protection abroad needs separate filings (for example the Madrid system).
 * - Examination report may raise objections; reply usually within 30 days; hearing if needed; acceptance, then publication
 *   in the Trade Marks Journal for a four-month opposition window; then the certificate.
 * - Without objections or opposition, registration often takes around 6 to 12 months (estimate; the registry sets the pace).
 * - Valid 10 years from the filing date, renewable every 10 years; renewal can be filed up to a year before expiry.
 * - Government fee depends on the applicant (lower for individuals, startups and small enterprises) and the number of classes.
 * Honesty rules: no prices, every timeline an estimate, no promise that a mark will be registered.
 */
export function trademarkAreaPage({ id, area, kicker, sub }: AreaInput): LicencePageData {
  const v = areaIndex(id);
  const office = isOfficeArea(area);

  const benefits = [
    { icon: "ShieldCheck", title: "The name is legally yours", line: "Registration is proof of ownership if anyone disputes your right to the brand." },
    { icon: "Scale", title: "Action against copycats", line: "You can send a legal notice and file an infringement case against look-alike brands." },
    { icon: "MapPinned", title: "Protection across India", line: "One registration covers the whole country, not just your street or city." },
    { icon: "Award", title: "The ® symbol", line: "Once registered, ® tells customers and competitors the brand is protected." },
    { icon: "Gem", title: "A business asset", line: "A registered mark can be licensed, franchised, sold or shown to investors." },
    { icon: "Store", title: "Marketplace brand listing", line: "Online marketplaces usually ask for a trademark application or registration to list a brand." },
    { icon: "RefreshCw", title: "Protection that lasts", line: "Valid for 10 years at a time and renewable for as long as you use it." },
    { icon: "Sparkles", title: "Customer trust", line: "People come back to a name they know, and you keep it when you grow." },
    { icon: "Handshake", title: "Stronger deals", line: "Distributors, franchisees and partners take a protected brand more seriously." },
    { icon: "BadgeCheck", title: "™ from day one", line: "You can use ™ as soon as the application is filed." },
  ];

  const applicants = [
    { icon: "Store", title: "Shops and showrooms", line: "Retail stores, supermarkets, boutiques and family businesses." },
    { icon: "Rocket", title: "Startups", line: "New brands, apps and products, protected before launch." },
    { icon: "Factory", title: "Manufacturers", line: "Product brands for factories and small units in every industry." },
    { icon: "Soup", title: "Food brands and restaurants", line: "Restaurants, bakeries, sweet shops, cloud kitchens and packaged food." },
    { icon: "ShoppingBag", title: "Online sellers", line: "Brands sold on marketplaces, social media and your own website." },
    { icon: "Briefcase", title: "Service businesses", line: "Agencies, consultants, clinics, salons, gyms and travel firms." },
    { icon: "GraduationCap", title: "Schools and coaching centres", line: "Institutes, tuition centres and training academies." },
    { icon: "Laptop", title: "IT and software firms", line: "Software products, SaaS, apps and IT service brands." },
    { icon: "Shirt", title: "Fashion and lifestyle", line: "Clothing, footwear, jewellery and cosmetics labels." },
    { icon: "UserRound", title: "Professionals and creators", line: "Personal brands, YouTube channels, artists and authors." },
    { icon: "Building2", title: "Companies and LLPs", line: "Company and product names filed in the entity's own name." },
    { icon: "Truck", title: "Traders and distributors", line: "Own-label goods for wholesale, export and distribution." },
  ];

  const documents = [
    { icon: "UserRound", title: "If you file as an individual", items: ["PAN card", "Aadhaar card", "Address proof", "Brand name"], hint: vary(["Sole proprietors file in the owner's own name.", "A proprietor can file even before GST registration.", "We collect these on WhatsApp; nothing needs to be couriered."], v) },
    { icon: "Building2", title: "If a company or firm files", items: ["PAN card", "Incorporation or partnership document", "GST certificate, if any", "Authorised signatory details"], hint: vary(["An Udyam certificate, if you have one, may qualify you for lower government fees.", "Companies, LLPs and firms file in the business's name.", "The person who signs needs authority from the business."], v, 1) },
    { icon: "FileText", title: "About the brand", items: ["Brand name, word or logo", "What you sell or the service you offer", "Date you started using it, if already in use", "Power of attorney (we prepare it)"], hint: vary(["Invoices, ads or packaging help prove the date of first use.", `Not launched yet in ${area}? You can file as "proposed to be used".`, "A clear logo file in JPG or PNG is enough."], v, 2) },
  ];

  const steps = [
    { title: vary(["Understand the brand", "Talk through your brand", "Know what you sell"], v), time: "Day 1", sub: "Your brand name or logo, what you sell and where you plan to sell it." },
    { title: vary(["Search the register", "Run a trademark search", "Check for similar marks"], v, 1), time: "1-2 days", sub: "We look for identical and similar marks and explain the risk honestly." },
    { title: vary(["Choose classes and draft", "Prepare the application", "Pick the right classes"], v, 2), time: "1-2 days", sub: "Classes chosen, goods or services described, documents and power of attorney prepared." },
    { title: vary(["File the application", "File with the registry", "Submit online"], v), time: "Same day", sub: "You get an application number and can start using ™." },
    { title: vary(["Examination and replies", "Follow-up to registration", "Objections, if any"], v, 1), time: "Often 6 to 12 months", sub: "We track the application, reply to any objection and keep you updated until the certificate." },
  ];

  const mistakes = [
    { icon: "SearchX", title: "No search before filing", problem: "A similar mark already on the register leads to an objection or opposition.", fix: "We search the register before you file and before you print packaging." },
    { icon: "Type", title: "A name that only describes", problem: "Names like \"Best Tea\" or \"Chennai Traders\" describe the product and are hard to register.", fix: "We check how distinctive the name is and suggest stronger options." },
    { icon: "Layers", title: "The wrong class", problem: "A mark filed in a class that doesn't cover what you sell gives little protection.", fix: "We map every product and service to the right class." },
    { icon: "FileWarning", title: "Wrong applicant or details", problem: "Filing in a relative's name, or a wrong date of first use, causes trouble later.", fix: "We check every detail against your documents before filing." },
    { icon: "CalendarClock", title: "Missing the objection deadline", problem: "If the examination report is not answered in time, the application can be treated as abandoned.", fix: "We track deadlines and draft the reply for you." },
    { icon: "Hourglass", title: "Waiting until the brand is famous", problem: "Someone else may file the name first once the brand starts doing well.", fix: "File early. ™ protects your use from the filing date." },
    { icon: "Award", title: "Using ® too early", problem: "® is allowed only after registration; using it earlier is not permitted.", fix: "Use ™ after filing and switch to ® once the certificate is issued." },
    { icon: "RefreshCw", title: "Forgetting renewal", problem: "A registered mark that is not renewed after 10 years can lapse.", fix: "We note your renewal date and remind you before it is due." },
  ];

  const compliance = [
    { icon: "SearchCheck", label: "While pending", title: "Watch the application", line: "Check the status regularly so an examination report is never missed." },
    { icon: "FilePen", label: "Within the deadline", title: "Reply to objections", line: "Examination reports usually need a reply within 30 days.", highlight: true },
    { icon: "Eye", label: "Ongoing", title: "Watch for copycats", line: "Keep an eye on new filings that look or sound like your brand, and oppose them in time." },
    { icon: "RefreshCw", label: "Every 10 years", title: "Renew the mark", line: "Renewal can be filed up to a year before the expiry date." },
    { icon: "Award", label: "After registration", title: "Use the mark as registered", line: "Use the brand in the form and for the goods or services you registered." },
    { icon: "ScrollText", label: "When things change", title: "Record changes", line: "A new address, owner or business name is updated with the registry." },
  ];

  const faqPool = [
    { q: `How long does trademark registration take for a business in ${area}?`, a: "The application is usually filed within a few days of finalising your details, and you can use ™ from then. Without objections or opposition, registration often takes around 6 to 12 months; objections or opposition can add more time. The registry sets the pace, so every timeline is an estimate." },
    { q: "Can I register a trademark before starting my business?", a: "Yes. You can file a brand as \"proposed to be used\". Many founders file before printing packaging or launching a website, so the name is secured early." },
    { q: "Should I register the name or the logo?", a: "A word mark protects the name in any style, which is usually the broadest protection. A logo mark protects the design. Many brands file the word mark first and the logo later, or both together." },
    { q: "What is a trademark class?", a: "Goods and services are grouped into 45 classes: 1 to 34 for products and 35 to 45 for services. Your trademark is protected only in the classes you file in, so we map what you sell to the right classes before filing." },
    { q: "Does a trademark filed from Chennai protect my brand across India?", a: "Yes. One registration protects your brand across India. Protection in other countries needs separate filings, for example through the Madrid system." },
    { q: "Is my company or GST name already a trademark?", a: "No. A company name with the MCA or a trade name on your GST registration does not give trademark rights. The brand has to be filed with the Trade Marks Registry." },
    { q: "What happens if my application gets an objection?", a: "The examiner lists the objections in an examination report. A written reply is usually due within 30 days, and a hearing may follow if needed. We draft the reply with arguments and evidence." },
    { q: "How much does trademark registration cost?", a: "The government fee depends on who is applying (it is lower for individuals, startups and small enterprises) and on the number of classes. Our professional fee is separate. We share an itemised quote before filing." },
    { q: "How long is a trademark valid?", a: "A registered trademark is valid for 10 years from the filing date and can be renewed every 10 years, for as long as you keep renewing it." },
    { q: "When can I use ™ and ®?", a: "You can use ™ as soon as the application is filed. The ® symbol can be used only after the trademark is registered." },
  ];

  const officeFaq = office
    ? { q: "Where is your office?", a: "Our office is in Karaima Nagar, Kundrathur, open Monday to Saturday, 9 am to 7 pm. You can visit us or work with us over WhatsApp and email." }
    : { q: `Do you have an office in ${area}?`, a: `Our office is in Karaima Nagar, Kundrathur. Businesses in ${area} work with us over WhatsApp and email, and are welcome to visit us Monday to Saturday, 9 am to 7 pm.` };

  return {
    id,
    service: TRADEMARK_SERVICE,
    meta: {
      title: fitTitle("Trademark Registration", area),
      description: fitDescription([
        `Trademark registration in ${area} for every business: brand search, class selection, filing and objection replies.`,
        `Register your brand name or logo in ${area}. Trademark search, application, objection reply and renewal handled for you.`,
        `Protect your brand in ${area} with a registered trademark: search, filing with the registry and follow-up until registration.`,
      ], v),
    },
    hero: {
      headline: { line1: "Trademark Registration", line2Before: "", accent: `in ${area}` },
      sub,
      badges: heroTrustPoints,
      whatsapp: `Hi National Filings, I want to register a trademark for my business in ${area}. Can we talk?`,
    },
    illustration: {
      icon: "ShieldCheck",
      kicker,
      title: vary(["Trademark Filed", "Brand Protected", "Mark Registered", "Application Accepted"], v),
      line: `Your ${area} brand`,
      stamp: vary(["™ in use", "® registered", "™ filed"], v),
      chips: [vary(["Search clear", "No similar marks", "Search done"], v), vary(["Class selected", "Classes mapped", "Description drafted"], v, 1), vary(["Application filed", "Objection answered", "Published in the Journal"], v, 2)],
      steps: ["Search", "Classes", "File", "Examine", "Register"],
    },

    benefitsSection: {
      title: vary([`Why register your trademark in ${area}`, `What a trademark gives your ${area} business`, `The benefits of a registered brand in ${area}`, `Why ${area} businesses protect their brand`], v),
      lead: vary([
        "Whatever you sell, your brand name is what customers remember. Registration makes sure it stays yours.",
        "A brand takes years to build and minutes to copy. A trademark gives you the legal right to stop that.",
        "Registering early protects the name you are investing in, before anyone else files it.",
      ], v, 1),
      cta: {
        title: vary(["Already using a brand name?", "Planning a new brand?", "Is your name available?"], v),
        sub: "Send us the name and what you sell. We'll check the register and tell you how it looks before you file.",
        message: `Hi National Filings, can you check if my brand name is available for trademark registration? I'm in ${area}.`,
      },
    },
    benefits: pick(benefits, v, 8, 3),

    applicantsSection: {
      title: vary([`Brands we register in ${area}`, `Every kind of business in ${area}`, `Who we help in ${area}`, `Trademarks for every business in ${area}`], v, 2),
      lead: vary([
        "We file trademarks for every kind of business, new or established, small or large.",
        "Whatever the business, the steps are the same; the classes and description are what we tailor.",
        "From a single shop to a growing company, every brand deserves protection.",
      ], v),
    },
    applicants: pick(applicants, v, 8, 5),

    highlights: {
      eyebrow: "What you can register",
      title: vary([`What you can protect in ${area}`, `Trademark options for ${area} businesses`, `Word, logo or both in ${area}?`, `Choosing what to register in ${area}`], v),
      lead: "Most businesses start with the name. The right choice depends on how you use the brand and what you sell.",
      items: [
        { icon: "Type", label: "Broadest protection", title: "Word mark", line: "Protects the brand name itself, in any font, colour or style.", highlight: true },
        { icon: "Palette", label: "Design protection", title: "Logo mark", line: "Protects the logo design as it appears, with or without the name." },
        { icon: "Layers", label: "45 classes", title: "Goods and services", line: "Classes 1 to 34 cover products and 35 to 45 cover services. You are protected in the classes you file." },
        { icon: "FilePen", label: "After filing", title: "Objection replies and renewal", line: "Replies to examination reports, hearings and renewal every 10 years." },
      ],
    },

    documentsSection: {
      title: vary([`Documents for trademark registration in ${area}`, `What we need to file your ${area} trademark`, `Papers for a trademark in ${area}`], v, 1),
      lead: "Most of this can be sent on WhatsApp. We prepare the application and the power of attorney ourselves.",
    },
    documents,
    documentsNote: {
      title: "Don't have all documents ready?",
      sub: "You can start with just your brand name and PAN. We'll tell you what else is needed.",
      message: `Hi National Filings, I'd like to start my trademark registration in ${area}. What do you need?`,
    },

    processSection: {
      title: vary([`How we register a trademark in ${area}`, `Trademark registration in ${area}, step by step`, `From brand name to registered trademark in ${area}`], v),
      lead: office ? "You can meet us at our Kundrathur office or work with us over WhatsApp and email." : "Most of the work runs on WhatsApp and email, and you can also meet us at our Kundrathur office.",
      cta: {
        title: "Start with a free name check",
        sub: "We'll search the register and tell you how your brand looks before you file.",
        message: `Hi National Filings, I'd like a trademark search for my brand in ${area}.`,
      },
    },
    steps,
    processNote: "Timelines are estimates. The Trade Marks Registry sets the pace, and objections or opposition can add time. No one can promise a mark will be registered.",

    mistakesSection: {
      title: vary([`Trademark mistakes we fix in ${area}`, `Common trademark mistakes in ${area}`, `What holds up trademarks in ${area}`], v, 2),
      lead: "Most trouble with trademarks comes from what happens before filing, not after.",
    },
    mistakes: pick(mistakes, v, 4, 3),

    costSection: {
      title: vary([`Trademark registration cost in ${area}`, `What it costs to register a trademark in ${area}`, `Fees for trademark registration in ${area}`], v),
      lead: "The government fee depends on who applies and how many classes you need. We confirm the full cost in writing before filing.",
      cta: {
        title: "Ask for a written quote",
        sub: "Tell us the brand, what you sell and whether you file as an individual or a business.",
        message: `Hi National Filings, can I get a quote for trademark registration in ${area}?`,
      },
    },
    costs: [
      { icon: "Landmark", label: "Per class", title: "Government filing fee", line: "Lower for individuals, startups and small enterprises; higher for other applicants." },
      { icon: "Layers", label: "Depends on what you sell", title: "Number of classes", line: "Each class is a separate fee, so we file only the classes you need.", highlight: true },
      { icon: "FilePen", label: "Only if raised", title: "Objection reply", line: "Drafting a reply or attending a hearing, quoted when it comes up." },
      { icon: "ReceiptText", label: "Quoted upfront", title: "Our professional fee", line: "Search, application, power of attorney and follow-up, agreed before we start." },
    ],

    compliance: {
      eyebrow: "After filing",
      title: vary([`Looking after your ${area} trademark`, `What to do after filing in ${area}`, `Keeping your ${area} brand protected`], v, 1),
      lead: "A trademark needs a little attention after filing so it is registered and stays in force.",
      items: pick(compliance, v, 4, 1),
    },

    reasonsTitle: vary([`Why ${area} businesses choose National Filings`, `Why register your trademark with us`, `Why brand owners in ${area} work with us`], v, 2),
    reasons: [
      { icon: "SearchCheck", title: "Search before filing", line: "We check the register first, so you know the risk before you spend." },
      { icon: "Layers", title: "The right classes", line: "Products and services mapped to the classes that actually protect you." },
      { icon: "FilePen", title: "Objections handled", line: "Replies and hearings drafted and followed up for you." },
      { icon: "MessageCircle", title: "WhatsApp updates", line: "Share documents and get status updates without visiting." },
      { icon: "MapPinned", title: office ? "Right here in Kundrathur" : "Office in Kundrathur", line: "Meet us Monday to Saturday, 9 am to 7 pm." },
      { icon: "Award", title: "Experience since 2012", line: "Registration and compliance work for Chennai businesses." },
    ],

    faqTitle: vary([`Trademark registration in ${area}: your questions`, `Questions about trademark registration in ${area}`, `Trademark registration in ${area}: FAQs`], v),
    faqs: [...pick(faqPool, v, 6, 3), officeFaq],

    related: nearbyAreas(id),
    relatedTitle: `Trademark registration in areas near ${area}`,

    final: {
      title: vary([`Register your trademark in ${area}`, `Protect your brand in ${area}`, `Secure your brand name in ${area} today`], v, 1),
      sub: "Tell us your brand and what you sell. We'll search the register, choose the classes and file your application.",
      message: `Hi National Filings, I want to register a trademark in ${area}. Where do we start?`,
    },
    catalogue: [`Trademark search in ${area}`, `Trademark registration in ${area}`, `Logo trademark registration in ${area}`, `Trademark objection reply in ${area}`],
  };
}
