import { heroTrustPoints } from "@/lib/proof";
import { FSSAI_SERVICE, nearbyAreas } from "../shared";
import type { FoodAreaData } from "./types";

/** L2-A2 · FSSAI Registration in Pallavaram. Primary keyword: "fssai registration in pallavaram". */
export const fssaiPallavaramPage: FoodAreaData = {
  id: "L2-A2",
  service: FSSAI_SERVICE,
  meta: {
    title: "FSSAI Registration in Pallavaram, Chennai | National Filings",
    description: "Need FSSAI registration in Pallavaram? We handle food licences for restaurants, cloud kitchens, caterers and bakeries, from documents to approval.",
  },
  hero: {
    headline: { line1: "FSSAI Registration", line2Before: "", accent: "in Pallavaram" },
    sub: "FSSAI registration in Pallavaram without leaving your kitchen. Send your documents on WhatsApp, and we'll prepare, file and follow up on the application.",
    badges: heroTrustPoints,
    whatsapp: "Hi National Filings, I'd like help with FSSAI registration in Pallavaram.",
  },
  illustration: {
    icon: "UtensilsCrossed",
    kicker: "Pallavaram, Chennai",
    title: "Food Registration",
    line: "Open for Orders",
    stamp: "Approved",
    chips: ["Photos received", "Form filed", "Certificate sent"],
    steps: ["Message", "Review", "Prepare", "Submit", "Open"],
  },
  layouts: { why: "panel", process: "cards", who: "cards", types: "table", changes: "notes", documents: "checklist", mistakes: "rows", costs: "list" },

  why: {
    title: "Why choose us for your FSSAI licence in Pallavaram",
    lead: "Running a kitchen leaves little time for forms. We keep your part small.",
    items: [
      { icon: "MessageCircle", title: "Done over WhatsApp", line: "Photos of your papers are enough to start. No trip across town between lunch and dinner service." },
      { icon: "ClipboardCheck", title: "Checked before it is sent", line: "Names, addresses and food categories are matched against your papers first." },
      { icon: "FileText", title: "Department queries answered", line: "If the officer asks for something, we explain it in plain words and send the reply." },
      { icon: "Layers", title: "GST and other registrations too", line: "Trade licence, Udyam, GST and FSSAI can be handled by the same team." },
    ],
    cta: {
      title: "Planning to open soon?",
      sub: "Tell us your opening date and what you'll serve. We'll work out what to file first.",
      message: "Hi National Filings, I'm opening a food business in Pallavaram soon. Can you help with FSSAI?",
    },
  },

  process: {
    title: "How your Pallavaram FSSAI application moves forward",
    lead: "Your part takes a few messages. The rest is ours.",
  },
  steps: [
    { title: "Message us the basics", time: "5 minutes", sub: "What you serve, where the kitchen is, and roughly how much you sell in a year." },
    { title: "Get a clear answer", time: "Same day", sub: "Which FSSAI type applies, which papers you need and what it will cost." },
    { title: "Send photos of your papers", time: "At your pace", sub: "We check each one and ask again only if something is unclear." },
    { title: "Approve and we submit", time: "1-2 days", sub: "You read the filled form, say yes, and it goes in on the FoSCoS portal." },
    { title: "We follow it to a decision", time: "Set by the department", sub: "Queries answered, inspection explained if there is one, certificate sent to you." },
  ],
  processNote: "The department sets its own pace, so we give estimates for our work only.",

  who: {
    title: "Food businesses in Pallavaram that must have FSSAI",
    lead: "Cooking, serving, baking, storing or delivering: each one needs a valid FSSAI number.",
    photos: [
      { icon: "ChefHat", title: "Cloud kitchens and takeaways", line: "Delivery apps ask for your FSSAI number before they list you.", image: "https://images.unsplash.com/photo-1652862729869-2f4e80c1849d?auto=format&fit=crop&w=1600&q=90", alt: "Noodles in an open cardboard takeaway box", credit: "Unsplash" },
      { icon: "UtensilsCrossed", title: "Caterers and event cooks", line: "Weddings, offices and functions, cooked at your kitchen or on site.", image: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1600&q=90", alt: "Catering buffet with snacks in steel serving dishes", credit: "Unsplash" },
      { icon: "Coffee", title: "Tea shops and small eateries", line: "Small counters count too, even with one stove and one person.", image: "https://images.unsplash.com/photo-1792318970204-9dec087455a0?auto=format&fit=crop&w=1600&q=90", alt: "Man preparing tea at a small stall", credit: "Unsplash" },
      { icon: "Store", title: "Bakeries and cake makers", line: "Shops with a counter and home bakers who take orders.", image: "https://images.unsplash.com/photo-1750506446249-18bc94a1242d?auto=format&fit=crop&w=1600&q=90", alt: "Cakes and pastries on display at a bakery", credit: "Unsplash" },
    ],
    also: "The same goes for supermarkets, fruit and meat shops, canteens, food warehouses, transporters and online food brands.",
  },

  types: {
    title: "Which FSSAI licence does a Pallavaram business need?",
    lead: "Match last year's turnover, or a fair estimate for a new business, with the table.",
    items: [
      { name: "Basic registration", limit: "₹1.5 crore or less a year", line: "The simplest form and the shortest list of papers. Suits cafes, bakeries, caterers and single kitchens." },
      { name: "State licence", limit: "More than ₹1.5 crore, up to ₹50 crore", line: "More detail about your premises and equipment. An officer may visit." },
      { name: "Central licence", limit: "More than ₹50 crore", line: "For very large operations." },
    ],
    note: "Holding a State licence with sales under ₹1.5 crore? You can move to registration. FSSAI charges nothing for the move and your number stays the same.",
    cta: {
      title: "Still unsure which row is yours?",
      sub: "Two questions on WhatsApp are usually enough for us to tell you.",
      message: "Hi National Filings, registration or licence? Please help me choose for my Pallavaram business.",
    },
  },

  changes: {
    title: "New FSSAI rules every Pallavaram owner should know",
    lead: "FSSAI rewrote parts of its licensing rules in March 2026. Here is what it means in practice.",
    items: [
      { topic: "Your certificate has no end date", before: "", now: "Registrations and licences now run on without renewal, unless they are suspended, cancelled or given up." },
      { topic: "The fee hasn't gone away", before: "", now: "It must stay paid. You can pay for one year or several at once, at any time of the year." },
      { topic: "Inspections follow risk", before: "", now: "Visits depend on the type of food and your record, so clean habits and good records count." },
    ],
  },

  documentsSection: {
    title: "FSSAI documents checklist for Pallavaram kitchens",
    lead: "Tick these off, take a photo of each and send them in one go.",
  },
  documents: [
    { icon: "UserRound", title: "Everyone sends these", items: ["Photo ID of the owner or partner", "One passport-size photo", "Proof of the kitchen or shop address", "Menu or product list"], hint: "A phone photo in good light is fine." },
    { icon: "Building2", title: "Add these for a licence", items: ["Company, LLP or partnership papers", "Kitchen layout with sizes", "List of machines and equipment", "Food safety management plan"], hint: "We help you prepare the layout and the plan." },
    { icon: "Factory", title: "Add these if you manufacture", items: ["Water test report", "Products and daily capacity", "Photos of the production area"], hint: "Needed for packed food, sweets and similar units." },
  ],
  documentsNote: {
    title: "Kitchen on rent?",
    sub: "That's fine. Send the rental agreement and we'll check whether the owner's consent is also needed.",
    message: "Hi National Filings, my kitchen in Pallavaram is rented. Which papers do I need for FSSAI?",
  },

  mistakesSection: {
    title: "Where FSSAI applications from busy kitchens go wrong",
    lead: "Small gaps, long delays. This is how we close them.",
  },
  mistakes: [
    { icon: "Shuffle", title: "Using another outlet's number", problem: "A second kitchen trades on the first one's FSSAI number.", fix: "We apply for each address where food is made, stored or sold." },
    { icon: "Clock", title: "A query left unread", problem: "The department asks a question on the portal and nobody replies.", fix: "We watch the application and tell you the same day." },
    { icon: "FileWarning", title: "The old menu on the form", problem: "New items are added, but the FSSAI record never changes.", fix: "Send us the new menu and we'll tell you if an update is due." },
    { icon: "Wallet", title: "An unpaid yearly fee", problem: "No renewal doesn't mean no fee. Unpaid fees can lead to suspension.", fix: "We keep your due date and remind you ahead of it." },
  ],

  costSection: {
    title: "FSSAI registration fees in Pallavaram, explained",
    lead: "No bundled price. You see what each part is for.",
    cta: {
      title: "Ask for your two-line quote",
      sub: "FSSAI's fee on one line, ours on the other. Nothing is filed until you agree.",
      message: "Hi National Filings, can you quote for FSSAI registration in Pallavaram?",
    },
  },
  costs: [
    { icon: "Landmark", label: "Paid to FSSAI", title: "FSSAI's own fee", line: "Lowest for registration, higher for a State or Central licence. Charged per year." },
    { icon: "FilePen", label: "Paid to us", title: "Our service fee", line: "One amount for checking, preparing, filing and following up. Agreed before we start." },
    { icon: "SearchCheck", label: "Paid to a lab", title: "Water or food tests", line: "Only for some businesses, mainly manufacturers. You pay the lab directly." },
    { icon: "RefreshCw", label: "₹0", title: "Moving to the new limits", line: "FSSAI charges no fee to shift an existing licence to the 2026 turnover limits." },
  ],

  faqTitle: "FSSAI in Pallavaram: straight answers",
  faqs: [
    { q: "Do I need to travel from Pallavaram to your office for a food licence?", a: "No. Papers, questions and approval of the form can all be handled on WhatsApp or email. If you prefer to meet, our office is in Karaima Nagar, Kundrathur, on the road from Pallavaram." },
    { q: "Can National Filings take over an FSSAI application I already started?", a: "Yes. Share the application number and any message from the department. We'll look at what was submitted, tell you what needs correcting and quote before doing the work." },
    { q: "How long has National Filings been helping Chennai businesses?", a: "Since 2012. We handle company, GST, tax, trademark and licence work, so your food registration sits with a team that knows the rest of your paperwork too." },
    { q: "Can you arrange GST and a trade licence along with FSSAI?", a: "Yes. Many food businesses need more than one registration. We list the ones that apply to you and file them in a sensible order, so one doesn't hold up another." },
    { q: "Does a Pallavaram restaurant need FSSAI registration or a licence?", a: "It depends on turnover. Up to ₹1.5 crore a year, basic registration applies. Between ₹1.5 crore and ₹50 crore, it is a State licence. Beyond ₹50 crore, it is a Central licence." },
    { q: "Can a cloud kitchen join delivery apps without an FSSAI number?", a: "No. Delivery platforms ask for a valid FSSAI number before listing a kitchen. Apply early, so your launch isn't waiting on it." },
    { q: "I have two outlets. Is one FSSAI number enough?", a: "Usually not. FSSAI approval is tied to the premises, so each address where you prepare, store or sell food normally needs its own." },
    { q: "My State licence is active, but my sales are under ₹1.5 crore. What now?", a: "You can move to registration through a self-declaration on FoSCoS. There is no migration fee, your number stays the same, and the licence fee you already paid is adjusted against the registration fee." },
    { q: "What happens if I forget the yearly FSSAI fee?", a: "Your registration or licence can be suspended until the fee, and any penalty, is paid. You aren't allowed to run the food business while it is suspended, so it's worth paying a few years together." },
    { q: "Do I tell FSSAI when I move my kitchen or add products?", a: "Yes. A new address, new food categories or a change in ownership should be updated through a modification on FoSCoS. We can file it for you." },
  ],

  related: nearbyAreas("L2-A2"),
  final: {
    title: "Ready to register your Pallavaram kitchen?",
    sub: "Send us your menu and your address. We'll reply with the FSSAI type, the papers and the cost.",
    message: "Hi National Filings, I'm ready to apply for FSSAI in Pallavaram. Here is what I sell:",
  },
  catalogue: ["FSSAI registration in Pallavaram", "FSSAI State licence in Pallavaram", "FSSAI Central licence in Pallavaram", "Change of FSSAI details in Pallavaram"],
};
