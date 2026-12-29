import { heroTrustPoints } from "@/lib/proof";
import { FSSAI_SERVICE, nearbyAreas } from "../shared";
import type { FoodAreaData } from "./types";

/** L2-A6 · FSSAI Registration in Tambaram. Primary keyword: "fssai registration in tambaram". Written for caterers, messes and canteens. */
export const fssaiTambaramPage: FoodAreaData = {
  id: "L2-A6",
  service: FSSAI_SERVICE,
  meta: {
    title: "FSSAI Registration in Tambaram, Chennai | National Filings",
    description: "FSSAI registration in Tambaram for caterers, hostel messes, canteens and meal suppliers. Clear advice on kitchens, contracts and the right type.",
  },
  hero: {
    headline: { line1: "FSSAI Registration", line2Before: "", accent: "in Tambaram" },
    sub: "Cooking for hostels, offices or functions? We handle FSSAI registration in Tambaram for caterers, messes and canteens, from the first paper to the decision.",
    badges: heroTrustPoints,
    whatsapp: "Hi National Filings, I run a catering or mess business in Tambaram and need FSSAI registration.",
  },
  illustration: { icon: "UtensilsCrossed", kicker: "Tambaram, Chennai", title: "Catering Kitchen", line: "Meals in Bulk", stamp: "Registered", chips: ["Kitchen confirmed", "Turnover added up", "Contract ready"], steps: ["Kitchen", "Sales", "Papers", "Apply", "Serve"] },
  layouts: { why: "panel", process: "cards", who: "tiles", types: "scale", changes: "compare", documents: "cards", mistakes: "rows", costs: "list" },

  why: {
    title: "FSSAI help for Tambaram caterers, messes and canteens",
    lead: "Bulk cooking raises questions a small shop never faces. We've listed the common ones for you.",
    items: [
      { icon: "Handshake", title: "Contract-ready papers", line: "Hostels, schools and offices often ask for FSSAI before signing. We help you keep the copy ready." },
      { icon: "MapPinned", title: "The right address on record", line: "Own kitchen, client's kitchen or both: we work out which address must be covered." },
      { icon: "Calculator", title: "Sales added up correctly", line: "Monthly contracts and one-day functions are counted together before we choose a type." },
      { icon: "FileText", title: "Food safety plan support", line: "If a licence is needed, we help you put your kitchen routine into the required format." },
    ],
    cta: { title: "Bidding for a mess or canteen contract?", sub: "Send us the list of papers the client wants. We'll mark the ones we can arrange.", message: "Hi National Filings, I'm bidding for a canteen contract near Tambaram. Which registrations do I need?" },
    chat: ["We cook for two hostels in Tambaram. Which FSSAI type?", "How many meals a day, and where do you cook?", "Meal count and kitchen address", "Thanks. Your sales point to a registration.", "Please go ahead"],
  },

  process: { title: "How we register a Tambaram catering kitchen", lead: "Cooking days are long, so each step is kept short for you." },
  steps: [
    { title: "Describe your cooking", time: "One call", sub: "Meals a day, clients, the kitchen address and whether you also cook on site." },
    { title: "Add up the sales", time: "Same day", sub: "Regular contracts plus functions give the figure that decides your type." },
    { title: "Share the documents", time: "Between services", sub: "Send photos whenever you get a free moment. We keep track of what's pending." },
    { title: "Read and approve", time: "1-2 days after papers", sub: "You check the kitchen address and activity, then we submit on FoSCoS." },
    { title: "Send it to your clients", time: "When approved", sub: "Use the certificate for contracts, tenders and function bookings." },
  ],
  processNote: "Larger kitchens may be inspected before approval. The department fixes that date, and we help you get ready for it.",

  who: {
    title: "Bulk food businesses in Tambaram that need FSSAI",
    lead: "Feeding ten people a day for payment counts just as much as feeding a thousand.",
    photos: [
      { icon: "Users", title: "Wedding and function caterers", line: "Large batches for a single day.", image: "https://images.unsplash.com/photo-1696400509465-1729ede98021?auto=format&fit=crop&w=1600&q=90", alt: "Large cooking pot over a wood fire", credit: "Gowtham AGM / Unsplash" },
      { icon: "Home", title: "Hostel and PG messes", line: "Three meals a day for residents.", image: "https://images.unsplash.com/photo-1711153419402-336ee48f2138?auto=format&fit=crop&w=1600&q=90", alt: "Steel compartment tray with roti, curry and sides", credit: "fuseviews / Unsplash" },
      { icon: "Building2", title: "Office and school canteens", line: "Run by the institution or a contractor.", image: "https://images.unsplash.com/photo-1680993032090-1ef7ea9b51e5?auto=format&fit=crop&w=1600&q=90", alt: "Steel plate with rice, poori and small bowls of curry", credit: "Zoshua Colah / Unsplash" },
      { icon: "Package", title: "Snack suppliers for events", line: "Tea-time trays and party packs.", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1600&q=90", alt: "Golden fried samosas with a green chilli", credit: "kabir cheema / Unsplash" },
    ],
    also: "Hospital kitchens, old-age home kitchens, community halls with cooking, roadside food stalls and meal subscription services are included.",
  },

  types: {
    title: "FSSAI type for a Tambaram caterer, by total sales",
    lead: "Count every contract and function for the year, not just the biggest client.",
    items: [
      { name: "Registration", limit: "Total up to ₹1.5 crore", line: "Covers most local caterers, hostel messes and small canteens." },
      { name: "State licence", limit: "Total of ₹1.5 crore to ₹50 crore", line: "For caterers with several large contracts running at once." },
      { name: "Central licence", limit: "Total above ₹50 crore", line: "For catering companies at a national scale." },
    ],
    note: "A new contract can change your type. Check the total before you sign, not at the end of the year.",
    cta: { title: "Several contracts, one kitchen?", sub: "Send us the monthly value of each. We'll add them up and tell you where you stand.", message: "Hi National Filings, I have several catering contracts in Tambaram. Which FSSAI type applies?" },
  },

  changes: {
    title: "Older FSSAI advice and what caterers follow now",
    lead: "Three points that came into effect with the 2026 rules.",
    items: [
      { topic: "How long it lasts", before: "A fixed number of years", now: "No end date, unless suspended, cancelled or surrendered" },
      { topic: "Where a licence begins", before: "Sales above ₹12 lakh a year", now: "Sales above ₹1.5 crore a year" },
      { topic: "Moving to the new type", before: "A fresh licence process", now: "A self-declaration on FoSCoS, with no migration fee" },
    ],
  },

  documentsSection: { title: "FSSAI documents for Tambaram mess and catering kitchens", lead: "The second card is only for those who need a licence." },
  documents: [
    { icon: "ClipboardCheck", title: "For every kitchen", items: ["Owner or partner's ID and photo", "Kitchen address proof", "Regular menu", "Client contract, if you cook on their site"], hint: "Cooking at the client's place? Add a letter from them about the kitchen." },
    { icon: "Building2", title: "For a State licence", items: ["Constitution papers of the firm", "Kitchen plan showing cooking and washing areas", "Vessels and machines used", "Water test report, where asked for", "Food safety plan"], hint: "We tell you which of these the form asks for in your case." },
  ],
  documentsNote: { title: "Client has asked for a copy urgently?", sub: "Tell us what you already hold. If your number is active, we'll help you find and download the certificate.", message: "Hi National Filings, my client needs an FSSAI copy for a catering contract in Tambaram. Can you help?" },

  mistakesSection: { title: "FSSAI mistakes that cost caterers a contract", lead: "Clients check these before they sign." },
  mistakes: [
    { icon: "MapPinned", title: "Office address in place of kitchen", problem: "The form shows the booking office, not where food is cooked.", fix: "We enter the kitchen and mention other places only where needed." },
    { icon: "Calculator", title: "Counting one client only", problem: "The type is chosen from the main contract and functions are ignored.", fix: "We total the whole year's sales before choosing." },
    { icon: "Users", title: "Relying on the client's number", problem: "A contractor cooks at a school using the school's FSSAI number.", fix: "We check who runs the kitchen and who must hold the number." },
    { icon: "Truck", title: "Forgetting food on the move", problem: "Meals are cooked in one place and sent out, but transport isn't mentioned.", fix: "We ask how food travels and include it where the form requires it." },
  ],

  costSection: {
    title: "FSSAI charges for Tambaram caterers and messes",
    lead: "Your quote depends on yearly sales and the number of kitchens.",
    cta: { title: "Running more than one kitchen?", sub: "Send each address. We'll price them together and show the split.", message: "Hi National Filings, please quote for FSSAI for my kitchens in and around Tambaram." },
  },
  costs: [
    { icon: "Landmark", label: "To the government", title: "Fee for each kitchen", line: "Every address with its own number has its own fee, paid by year." },
    { icon: "FilePen", label: "To National Filings", title: "Filing for each kitchen", line: "Papers, form and follow-up. Tell us about all kitchens so we can quote together." },
    { icon: "SearchCheck", label: "To a laboratory", title: "Water testing", line: "Needed only when the application asks for it. The lab sets its own price." },
  ],

  faqTitle: "Tambaram caterers and messes ask",
  faqs: [
    { q: "Does National Filings handle FSSAI for catering contracts?", a: "Yes. We look at the client's paper list, your kitchen and your yearly sales, then file the registration or licence that fits. We can also arrange GST and other registrations the client asks for." },
    { q: "Can National Filings register two kitchens in Tambaram together?", a: "Yes. Each address gets its own application, but we collect the common papers once and file them side by side. You receive one quote covering both." },
    { q: "Will you prepare us for an FSSAI inspection?", a: "Yes, if one is scheduled. We explain what officers usually look at, such as cleanliness, storage, water, pest control and records, so you can put things in order beforehand." },
    { q: "I'm in the kitchen all day. When can I reach National Filings?", a: "Call between 9 am and 7 pm, Monday to Saturday. You can leave papers and voice notes on WhatsApp whenever you're free, and we'll reply during working hours." },
    { q: "Does a PG or hostel mess in Tambaram need FSSAI?", a: "Yes, if meals are provided as part of what residents pay for or sold separately. Whoever runs the mess holds the number, whether that's the hostel owner or a contractor." },
    { q: "Who needs FSSAI, the canteen contractor or the company?", a: "Generally the one who runs the kitchen and serves the food. If a contractor does that, the contractor needs it for that site. Read the contract, as some clients want both names covered." },
    { q: "I only cater for weddings a few times a month. Is FSSAI still needed?", a: "Yes. The law looks at whether you run a food business, not how often you cook. With smaller yearly sales, you would normally need only a registration." },
    { q: "I cook at different halls. Which address goes on my FSSAI?", a: "Your base kitchen or the place where you store and prepare food. If you never use a fixed kitchen and cook only at venues, talk to us first, because the address needs some thought." },
    { q: "Do free meals at a trust or community kitchen need FSSAI?", a: "The food law can apply even when no profit is made. Regular kitchens run by trusts should check their position. We can review your case and suggest the right step." },
    { q: "Can one FSSAI number cover cooking and transport of meals?", a: "Often yes, when you deliver your own food from the registered kitchen. The activities should be mentioned correctly in the application. A separate transport business needs its own approval." },
  ],

  related: nearbyAreas("L2-A6"),
  final: { title: "Get your Tambaram kitchen ready for the next contract", sub: "Tell us how many meals you cook and where. We'll suggest the right FSSAI type.", message: "Hi National Filings, I cook in bulk in Tambaram and want FSSAI registration." },
  catalogue: ["FSSAI registration in Tambaram", "Catering FSSAI licence in Tambaram", "Hostel mess and canteen FSSAI in Tambaram", "FSSAI State licence in Tambaram"],
};
