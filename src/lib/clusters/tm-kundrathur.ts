import type { LicencePageData } from "../licences/types";
import { trademarkAreaPage } from "./area-pages/trademark";
import { card, faq, labelled, mistake } from "./area-pages/kit";

const base = trademarkAreaPage({
  id: "P5-A1",
  area: "Kundrathur",
  kicker: "Kundrathur, Chennai 600069",
  sub: "Before you paint the signboard, check the name. We search the trademark register for Kundrathur businesses and file the application for you.",
});

/**
 * P5-A1 · Trademark Registration in Kundrathur (/chennai/trademark-registration-in-kundrathur).
 * Written by hand for the town our office is in, so it shares only the page design with the other area pages.
 * Local facts used on the Kundrathur pages (checked 2026-12-24): Kundrathur is the taluk headquarters, in Kancheepuram
 * district, run by Kundrathur Municipality; it has a Sub-Registrar office; the Thirumudivakkam industrial estate is
 * about 3 km away. Legal facts are the ones listed in area-pages/trademark.ts.
 */
export const trademarkKundrathurPage: LicencePageData = {
  ...base,
  meta: {
    ...base.meta,
    description: "Trademark registration in Kundrathur for shops, food brands and workshops. We search the name first, file in the right class and reply to objections.",
  },
  benefitsSection: {
    title: "When a Kundrathur shop name needs a trademark",
    lead: "A name people know around town is worth protecting before you open the next branch or start selling online.",
    cta: {
      title: "Is your name free to use?",
      sub: "Send us the name and what you sell. We'll look for similar marks on the register.",
      message: "Hi National Filings, can you check if my shop name in Kundrathur is free to register as a trademark?",
    },
  },
  benefits: [
    card("Store", "You're opening a second branch", "The name travels to a new area where someone else may already use it."),
    card("ShoppingCart", "You're going online", "Marketplaces ask for a trademark before you can join their brand programmes."),
    card("Package", "You're printing packets", "Changing a name after printing thousands of covers is expensive."),
    card("Scale", "Someone is copying you", "Registration gives you a much stronger case than long use alone."),
    card("Handshake", "You want to give a franchise", "You can only license a name you can show is yours."),
    card("Users", "The family is dividing the business", "Registration records who owns the name."),
  ],
  applicantsSection: {
    title: "Kundrathur brands we file for",
    lead: "You don't need a big company. A single-owner shop can hold a trademark.",
  },
  applicants: [
    card("UtensilsCrossed", "Sweet stalls, bakeries and messes", "Food names spread fast, and get copied fast."),
    card("Shirt", "Textile and tailoring shops", "Including home boutiques selling on Instagram."),
    card("Factory", "Workshops with their own product", "Makers moving from job work to selling under their own name."),
    card("GraduationCap", "Schools and tuition centres", "Names that parents recommend to each other."),
    card("Stethoscope", "Clinics and pharmacies", "Practices known by a brand as well as a doctor."),
    card("HardHat", "Builders", "Project and company names used on every hoarding."),
  ],
  highlights: {
    eyebrow: "Before you file",
    title: "Which Kundrathur shop names can be registered",
    lead: "The registry looks at how special the name is. These four kinds are treated very differently.",
    items: [
      labelled("Sparkles", "Strongest", "Invented words", "A made-up word that means nothing else is the easiest to protect.", true),
      labelled("Landmark", "Often crowded", "Names of deities", "Murugan, Amman and similar names are shared by many shops. You need another distinctive word or a logo."),
      labelled("MapPinned", "Weak", "Place names", "\"Kundrathur\" on its own tells people where you are, so it can't usually belong to one shop."),
      labelled("UserRound", "Possible", "Family names and initials", "Common surnames face objections. Long use and a designed logo help."),
    ],
  },
  documentsSection: {
    title: "What to send for a trademark in Kundrathur",
    lead: "Most shop owners have all of this on their phone already.",
  },
  documents: [
    { icon: "Store", title: "If you own the shop alone", items: ["PAN and Aadhaar", "Shop or home address proof", "Udyam certificate, if you have one"], hint: "Udyam registration can bring the government fee down." },
    { icon: "Building2", title: "If it is a firm or company", items: ["PAN of the business", "Partnership deed or incorporation certificate", "Name of the person who will sign"], hint: "File in the name of the business, not one partner, unless you all agree otherwise." },
    { icon: "Package", title: "To show the name is in use", items: ["A photo of the signboard", "Your oldest bill with the name on it", "Packaging, menu or social media page"], hint: "The oldest dated proof matters most if someone else claims the name." },
  ],
  documentsNote: {
    title: "Only have a name so far?",
    sub: "That's enough. A name can be filed before the shop opens.",
    message: "Hi National Filings, I haven't opened yet, but I want to protect my brand name in Kundrathur.",
  },
  processSection: {
    title: "Protecting a Kundrathur brand, from search to certificate",
    lead: "Filing is quick. The registry's checks take months, and we follow them for you.",
    cta: {
      title: "Start with the search",
      sub: "If the name is risky, it's better to know this week than after the signboard is up.",
      message: "Hi National Filings, please search the trademark register for my brand name before I file.",
    },
  },
  steps: [
    { title: "Name check", time: "1 to 2 days", sub: "Names that look or sound alike, in the classes that matter to you." },
    { title: "Decide what to file", time: "With you", sub: "The word, the logo or both, and in which classes." },
    { title: "Application filed", time: "Same day once ready", sub: "You get a number and may start using ™." },
    { title: "Registry examines it", time: "Some months", sub: "If there is an objection, we normally have 30 days to reply." },
    { title: "Journal, then certificate", time: "4-month window", sub: "Others may oppose after publication. If nobody does, it is registered." },
  ],
  processNote: "The Trade Marks Registry decides every application, so no one can promise a result or a date.",
  mistakesSection: {
    title: "Trademark mistakes made by local shops",
    lead: "We see these after the money has been spent on boards and boxes.",
  },
  mistakes: [
    mistake("SearchX", "Searching only on Google", "A name with no website may still be on the trademark register.", "We search the register itself, including names that sound the same."),
    mistake("ReceiptText", "Thinking GST protects the name", "A trade name on a GST certificate gives no right over the brand.", "We file a trademark for the name you trade under."),
    mistake("Layers", "Filing for the shop, not the product", "Running a sweet shop and selling packed sweets fall under different classes.", "We list what you sell now and what you plan to add."),
    mistake("Mail", "Not seeing the objection letter", "It goes to the email given on the form, often an agent who has moved on.", "We watch the status online and tell you the same week."),
  ],
  costSection: {
    ...base.costSection,
    title: "What a trademark costs a Kundrathur business",
    lead: "The government charges per class, and individuals and small enterprises pay the lower rate. Our fee is listed separately in the quote.",
  },
  compliance: undefined,
  reasonsTitle: "Why Kundrathur brands file through us",
  reasons: [
    card("SearchCheck", "The bad news first", "If the name is likely to be refused, we tell you before you pay to file."),
    card("MapPinned", "Bring your samples in", "Show us the packet, board or menu at our Karaima Nagar office."),
    card("Layers", "The rest of the paperwork", "GST, Udyam and food licences can be handled in the same place."),
  ],
  faqTitle: "Trademark questions from Kundrathur shop owners",
  faqs: [
    faq("Can I bring my logo and packaging to your office?", "Yes, it helps us see how the name is really used. We're in Karaima Nagar, Kundrathur, Monday to Saturday, 9 am to 7 pm."),
    faq("Will you tell me if my name is likely to be rejected?", "Yes. After the search we tell you how risky the name looks and why, and you decide whether to file."),
    faq("Who files the application, you or a third party?", "Our team prepares it with you and confirms who will act before the registry. You sign an authorisation, and every message about the application reaches you."),
    faq("Do you watch the application after it is filed?", "Yes. We check its status, tell you about any objection and quote for the reply before doing the work."),
    faq("Can I trademark a shop name that includes \"Kundrathur\"?", "You can apply if the name has another distinctive part. The place name alone is unlikely to be given to one business."),
    faq("Another shop in Kundrathur is using my name. What can I do?", "Collect proof of how long you have used it, such as old bills and photos. With a registration you can send a legal notice for infringement. Without one, your rights depend on proving earlier use."),
    faq("My shop is named after a god. Can it be registered?", "Sometimes. Such names are shared by many businesses, so the application usually needs an extra word or a distinctive logo."),
    faq("I run a small food business from home. Is a trademark worth it?", "It is if you sell in packets, take online orders or plan to grow. Filing as an individual keeps the government fee at the lower rate."),
    faq("Should I file the Tamil name, the English name or both?", "File the version customers see most. If the board and packets use both, two applications or a combined logo may be needed, and we'll show you the cost of each."),
    faq("How soon can I put ™ on my board?", "As soon as the application is filed. Wait for the certificate before using ®."),
  ],
  final: {
    title: "Protect your Kundrathur brand name",
    sub: "Send the name and what you sell. We'll search it and tell you honestly how it looks.",
    message: "Hi National Filings, I want to register a trademark for my business in Kundrathur.",
  },
};
