import { heroTrustPoints } from "@/lib/proof";
import { FSSAI_SERVICE, nearbyAreas } from "../shared";
import type { FoodAreaData } from "./types";

/** L2-A4 · FSSAI Registration in Anakaputhur. Primary keyword: "fssai registration in anakaputhur". Written for running businesses that are growing. */
export const fssaiAnakaputhurPage: FoodAreaData = {
  id: "L2-A4",
  service: FSSAI_SERVICE,
  meta: {
    title: "FSSAI Registration in Anakaputhur | National Filings",
    description: "FSSAI registration in Anakaputhur for running and growing food businesses. New numbers, upgrades to a licence, and corrections filed on FoSCoS.",
  },
  hero: {
    headline: { line1: "FSSAI Registration", line2Before: "", accent: "in Anakaputhur" },
    sub: "Already selling food, or ready to supply more shops? We handle FSSAI registration in Anakaputhur, along with upgrades and corrections as you grow.",
    badges: heroTrustPoints,
    whatsapp: "Hi National Filings, I run a food business in Anakaputhur and want to sort out my FSSAI.",
  },
  illustration: {
    icon: "UtensilsCrossed",
    kicker: "Anakaputhur, Chennai",
    title: "FSSAI Record",
    line: "Growing Kitchen",
    stamp: "Up to date",
    chips: ["Details matched", "Products added", "Fee date noted"],
    steps: ["Review", "Decide", "Collect", "File", "Track"],
  },
  layouts: { why: "panel", process: "timeline", who: "cards", types: "scale", changes: "notes", documents: "cards", mistakes: "cards", costs: "list" },

  why: {
    title: "FSSAI support for growing Anakaputhur food businesses",
    lead: "New number, bigger licence or an old record to correct: tell us where you stand.",
    items: [
      { icon: "SearchCheck", title: "We look at your record first", line: "If you already have a number, we check its type, address and products before suggesting anything." },
      { icon: "TrendingUp", title: "Ready for the next size", line: "When sales are heading past the limit, we plan the move to a licence with you." },
      { icon: "Package", title: "Pack details looked over", line: "Send your label design and we'll check that the FSSAI logo and number are in place." },
      { icon: "Users", title: "Owner or partner changes", line: "Partners, a change of owner or a second generation joining: we sort out whose name goes where." },
    ],
    cta: {
      title: "Has a shop or distributor asked for your FSSAI number?",
      sub: "Tell us what they need and by when. We'll check what you have and what is missing.",
      message: "Hi National Filings, a buyer has asked for my FSSAI number. My business is in Anakaputhur.",
    },
  },

  process: {
    title: "From first check to FSSAI number in Anakaputhur",
    lead: "We begin with what you already have, so nothing is done twice.",
  },
  steps: [
    { title: "Review what exists", time: "First call", sub: "Any old FSSAI number, GST details, address and the full product range." },
    { title: "Decide the route", time: "Same day", sub: "A fresh registration, a licence, or a change to your current record." },
    { title: "Collect what's missing", time: "Your timing", sub: "We ask only for papers that aren't already in hand." },
    { title: "File on FoSCoS", time: "1-2 days after papers", sub: "You approve the details, then we submit and share the application number." },
    { title: "Track the outcome", time: "Until decided", sub: "We answer queries and pass on the certificate when it is issued." },
  ],
  processNote: "The days shown cover our work. The department's review time varies from one application to another.",

  who: {
    title: "Anakaputhur kitchens, makers and suppliers FSSAI covers",
    lead: "Some sell to customers directly. Others supply shops. Both are food businesses.",
    photos: [
      { icon: "UtensilsCrossed", title: "Biryani shops and restaurants", line: "Dine-in, parcels and bulk orders from one kitchen.", image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1600&q=90", alt: "Plate of biryani with mint and cucumber slices", credit: "Shreyak Singh / Unsplash" },
      { icon: "ChefHat", title: "Batter, chapati and parotta makers", line: "Ready-to-cook items sold to homes, hotels and shops.", image: "https://images.unsplash.com/photo-1691502511721-a868792ab923?auto=format&fit=crop&w=1600&q=90", alt: "Hands shaping balls of dough on a floured tray", credit: "Dixit Dhinakaran / Unsplash" },
      { icon: "Coffee", title: "Juice and dessert counters", line: "Fresh juice, shakes, ice cream and falooda.", image: "https://images.unsplash.com/photo-1760678874444-a9a481c45a2e?auto=format&fit=crop&w=1600&q=90", alt: "Brightly painted juice corner stall", credit: "Praswin Prakashan / Unsplash" },
      { icon: "Package", title: "Mixture and savoury makers", line: "Loose or packed snacks for other sellers.", image: "https://images.unsplash.com/photo-1791989396500-127d525aa9f7?auto=format&fit=crop&w=1600&q=90", alt: "Glass display cases filled with Indian savoury snacks", credit: "atelierbyvineeth / Unsplash" },
    ],
    also: "FSSAI also covers wholesalers, cold storage units, food delivery vehicles, oil and flour mills, health food brands and repackers.",
  },

  types: {
    title: "Growing in Anakaputhur? See when your FSSAI type changes",
    lead: "The type follows your turnover, so it can change as sales rise.",
    items: [
      { name: "Registration", limit: "₹1.5 crore or below", line: "Stay here while yearly sales are within this limit, even with staff and regular bulk orders." },
      { name: "State licence", limit: "₹1.5 crore to ₹50 crore", line: "The next step once sales cross the first limit. It asks for more papers, so start early." },
      { name: "Central licence", limit: "Beyond ₹50 crore", line: "For food companies working at a much larger scale." },
    ],
    note: "Turnover means total sales for the year, not profit. Your GST returns or accounts are the best place to check it.",
    cta: {
      title: "Sales going up this year?",
      sub: "Send us last year's turnover and this year's so far. We'll tell you if a licence is getting close.",
      message: "Hi National Filings, my sales in Anakaputhur are growing. Do I need to move to an FSSAI licence?",
    },
  },

  changes: {
    title: "What the 2026 FSSAI rules mean for a running business",
    lead: "If you registered before 2026, three things work differently now.",
    items: [
      { topic: "No more renewal filing", before: "", now: "Your registration or licence carries on by itself. It ends only if it is suspended, cancelled or surrendered." },
      { topic: "Higher limits", before: "", now: "Registration now goes up to ₹1.5 crore in yearly sales, so some State licence holders can step down to it." },
      { topic: "Same number after moving", before: "", now: "Shifting to the type that fits the new limits is a self-declaration on FoSCoS, and your number doesn't change." },
    ],
  },

  documentsSection: {
    title: "Documents for FSSAI registration in Anakaputhur",
    lead: "Pick the card that matches your case.",
  },
  documents: [
    { icon: "FileCheck2", title: "Applying for the first time", items: ["Identity proof of the owner", "Photograph of the owner", "Electricity bill or rent agreement", "Product list, including packed items"], hint: "Have GST? Share the certificate so the business name matches." },
    { icon: "RefreshCw", title: "Changing or upgrading", items: ["Current FSSAI certificate", "FoSCoS login, if you have it", "Proof of what has changed", "Latest turnover figure", "Layout and equipment list, for a licence"], hint: "Lost the login? Tell us and we'll explain how to recover it." },
  ],
  documentsNote: {
    title: "Not sure what your old certificate covers?",
    sub: "Send a photo of it. We'll read the type, address and products and tell you if anything needs changing.",
    message: "Hi National Filings, here is my old FSSAI certificate from Anakaputhur. Does anything need changing?",
  },

  mistakesSection: {
    title: "FSSAI problems that show up as a business grows",
    lead: "They stay quiet until a buyer or an officer asks for the certificate.",
  },
  mistakes: [
    { icon: "TrendingUp", title: "Outgrowing the registration", problem: "Sales pass ₹1.5 crore, but the business still runs on a basic registration.", fix: "We compare your turnover with the limit and file for the licence in time." },
    { icon: "Users", title: "The certificate names the old owner", problem: "The shop has changed hands, but FSSAI still shows the previous person.", fix: "We tell you whether to modify the record or apply afresh, then file it." },
    { icon: "Package", title: "Selling packs on a cooking-only record", problem: "The kitchen now packs snacks, but only served meals are listed.", fix: "We add the right activity and food category to your record." },
    { icon: "Truck", title: "The godown left off", problem: "Stock is kept at a second address that FSSAI doesn't know about.", fix: "We ask about every place you use and tell you which ones need cover." },
  ],

  costSection: {
    title: "FSSAI registration charges in Anakaputhur",
    lead: "What you pay depends on whether this is a new number, an upgrade or a correction.",
    cta: {
      title: "Get the figure for your case",
      sub: "Send your current certificate, or say you don't have one. We'll list the charges line by line.",
      message: "Hi National Filings, please share the FSSAI charges for my business in Anakaputhur.",
    },
  },
  costs: [
    { icon: "Landmark", label: "Government fee", title: "New registration or licence", line: "Depends on the type and on how many years you pay for at once." },
    { icon: "FilePen", label: "Quoted per case", title: "Changes to an existing record", line: "Address, products, ownership or type. We confirm any government charge before filing." },
    { icon: "Headset", label: "Our fee", title: "Review, filing and follow-up", line: "Fixed after we've seen your papers, and shared before work begins." },
  ],

  faqTitle: "Anakaputhur food businesses: FSSAI questions",
  faqs: [
    { q: "Can National Filings check my existing FSSAI certificate?", a: "Yes. Send a clear photo on WhatsApp. We'll look at the type, address and listed products, compare them with how you work today and tell you if a change is needed." },
    { q: "I got my FSSAI number through another agent. Can you handle it now?", a: "Yes. You are free to change who helps you. We'll need your FSSAI number and access to the FoSCoS account. If the account uses the agent's contact details, we'll explain how to get it updated." },
    { q: "Do you work with food manufacturers in Anakaputhur?", a: "Yes. We file for small makers of batter, snacks, sweets and other packed food. Manufacturing usually needs a few more details, such as products, capacity and a water test report." },
    { q: "Can National Filings visit our kitchen in Anakaputhur?", a: "Most filings don't need a visit, since photos and a simple sketch are enough. If you'd like to go through things in person, call us to fix a time at our Kundrathur office." },
    { q: "When should an Anakaputhur business move from FSSAI registration to a licence?", a: "When yearly turnover goes above ₹1.5 crore. Begin before you cross it, because a licence application needs more documents and may involve an inspection." },
    { q: "Do I need FSSAI if I only supply food to other shops?", a: "Yes. Makers, wholesalers and distributors are food businesses even if they never meet the final customer. Shops and larger buyers usually ask for your number before they stock your product." },
    { q: "What FSSAI details go on a food packet?", a: "The FSSAI logo and your registration or licence number must be on the label. Labels also need details such as ingredients, net quantity, dates and the maker's address, so get the design checked before printing." },
    { q: "Can I transfer my FSSAI registration to a new owner?", a: "It isn't handed over like a shop key. FSSAI has to be told about the change, and depending on the case the new owner updates the record or makes a fresh application. Ask us before the sale is completed." },
    { q: "Does a godown need its own FSSAI number?", a: "Usually yes, if food is stored there and it is at a different address. Storage is one of the activities the food law covers. Share both addresses and we'll confirm what applies." },
    { q: "How do I close my FSSAI registration if I stop the business?", a: "You surrender it through FoSCoS. Since registrations no longer expire on their own, don't just leave it open. We can file the surrender and share the confirmation with you." },
  ],

  related: nearbyAreas("L2-A4"),
  final: {
    title: "Get your Anakaputhur FSSAI record in order",
    sub: "Send your certificate if you have one, or your product list if you don't. We'll take a look and call you.",
    message: "Hi National Filings, please check what my food business in Anakaputhur needs for FSSAI.",
  },
  catalogue: ["FSSAI registration in Anakaputhur", "FSSAI State licence in Anakaputhur", "FSSAI upgrade in Anakaputhur", "FSSAI modification in Anakaputhur"],
};
