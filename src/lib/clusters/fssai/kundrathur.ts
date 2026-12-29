import { heroTrustPoints } from "@/lib/proof";
import { FSSAI_SERVICE, nearbyAreas } from "../shared";
import type { FoodAreaData } from "./types";

/** L2-A1 · FSSAI Registration in Kundrathur. Primary keyword: "fssai registration in kundrathur". Our office is here. */
export const fssaiKundrathurPage: FoodAreaData = {
  id: "L2-A1",
  service: FSSAI_SERVICE,
  meta: {
    title: "FSSAI Registration in Kundrathur, Chennai | National Filings",
    description: "FSSAI registration in Kundrathur for hotels, sweet shops, home kitchens and food makers. Visit our local office or send your documents on WhatsApp.",
  },
  hero: {
    headline: { line1: "FSSAI Registration", line2Before: "", accent: "in Kundrathur" },
    sub: "Get your FSSAI registration in Kundrathur from an office in the same town. Tell us what you cook, pack or sell, and we'll file the right application.",
    badges: heroTrustPoints,
    whatsapp: "Hi National Filings, I need FSSAI registration for my food business in Kundrathur. Can we talk?",
  },
  illustration: {
    icon: "UtensilsCrossed",
    kicker: "Kundrathur 600069",
    title: "FSSAI Certificate",
    line: "Your Kitchen",
    stamp: "Registered",
    chips: ["Turnover checked", "Food category set", "Number received"],
    steps: ["Talk", "Check", "Collect", "File", "Display"],
  },
  layouts: { why: "icons", process: "timeline", who: "tiles", types: "scale", changes: "compare", documents: "cards", mistakes: "cards", costs: "cards" },

  why: {
    title: "Why Kundrathur food businesses come to us for FSSAI",
    lead: "You can sit across the table from the person filing your application.",
    items: [
      { icon: "MapPinned", title: "An office you can walk into", line: "Karaima Nagar, Kundrathur. Monday to Saturday, 9 am to 7 pm." },
      { icon: "SearchCheck", title: "The right type, first time", line: "We check your turnover and activity before choosing registration or a licence." },
      { icon: "ListTree", title: "Every product covered", line: "Snacks, meals, sweets or packed food, each listed in its proper category." },
      { icon: "UserCheck", title: "One person to ask", line: "The same person takes your documents, files them and answers your calls." },
      { icon: "ReceiptText", title: "Two clear figures", line: "The FSSAI fee and our fee, shown separately before we begin." },
      { icon: "Award", title: "Filing since 2012", line: "Registrations and licences for Chennai businesses, year after year." },
    ],
    cta: {
      title: "Opening a food business in Kundrathur?",
      sub: "Bring your idea to the office, or send it on WhatsApp. We'll tell you what to apply for before you spend on boards and packaging.",
      message: "Hi National Filings, I'm opening a food business in Kundrathur. What do I need for FSSAI?",
    },
  },

  process: {
    title: "How FSSAI registration works at our Kundrathur office",
    lead: "Most owners need one visit, or none at all.",
  },
  steps: [
    { title: "Tell us what you sell", time: "One short talk", sub: "Your menu or product list, where you prepare it and your expected yearly sales." },
    { title: "We name the right type", time: "Same day", sub: "Registration, State licence or Central licence, with the reason explained." },
    { title: "Hand over the papers", time: "When you're ready", sub: "Drop copies at the office or send clear photos on WhatsApp." },
    { title: "We file on FoSCoS", time: "1-2 days after papers", sub: "FoSCoS is FSSAI's online portal. We fill it in, you confirm the details." },
    { title: "Put up your certificate", time: "On approval", sub: "You get the certificate and number, ready to display at your premises." },
  ],
  processNote: "Times are estimates for our part of the work. FSSAI and the food safety department decide when an application is approved.",

  who: {
    title: "Kundrathur kitchens, shops and makers that need FSSAI",
    lead: "If food passes through your hands for a living, the rule covers you, whatever the size.",
    photos: [
      { icon: "Soup", title: "Hotels, messes and tiffin centres", line: "Meals cooked and served every day.", image: "https://images.unsplash.com/photo-1742281257687-092746ad6021?auto=format&fit=crop&w=1600&q=90", alt: "South Indian thali with rice, sambar and vegetables beside a banana leaf", credit: "Unsplash" },
      { icon: "Store", title: "Sweet and snack shops", line: "Sweets and savouries made or sold over the counter.", image: "https://images.unsplash.com/photo-1758910536889-43ce7b3199fd?auto=format&fit=crop&w=1600&q=90", alt: "Trays of Indian sweets in a shop display counter", credit: "Unsplash" },
      { icon: "Package", title: "Masala and packed food makers", line: "Powders, pickles and mixes sold in packs.", image: "https://images.unsplash.com/photo-1757802261994-3c31584daafd?auto=format&fit=crop&w=1600&q=90", alt: "Labelled glass jars of ground spices on steel shelves", credit: "Unsplash" },
      { icon: "ShoppingBag", title: "Provision and rice shops", line: "Grains, pulses and groceries by the kilo.", image: "https://images.unsplash.com/photo-1775259608525-cf332eaf89d3?auto=format&fit=crop&w=1600&q=90", alt: "Open sacks of grains, beans and pulses for sale", credit: "Unsplash" },
    ],
    also: "Also covered: home cooks, bakers, caterers, tea shops, juice counters, milk and water suppliers, and anyone who stores or transports food.",
  },

  types: {
    title: "Registration or licence? Find your FSSAI type by turnover",
    lead: "Yearly turnover is the main test. These limits have applied since 1 April 2026.",
    items: [
      { name: "Registration", limit: "Up to ₹1.5 crore", line: "Where most small food businesses start: home kitchens, shops, stalls and small hotels." },
      { name: "State licence", limit: "₹1.5 crore to ₹50 crore", line: "For bigger restaurants, producers and distributors whose sales have crossed the first limit." },
      { name: "Central licence", limit: "Above ₹50 crore", line: "For the largest food companies." },
    ],
    note: "Just starting? Use a realistic estimate of your first year's sales. If you cross a limit later, the type can be changed.",
    cta: {
      title: "Close to the ₹1.5 crore line?",
      sub: "Share last year's sales figure and we'll tell you which side of the limit you are on.",
      message: "Hi National Filings, which FSSAI type fits my turnover? My business is in Kundrathur.",
    },
  },

  changes: {
    title: "What changed for FSSAI holders in 2026",
    lead: "Older advice about renewing every few years is out of date.",
    items: [
      { topic: "Validity", before: "Renewed every one to five years", now: "Stays valid unless suspended, cancelled or surrendered" },
      { topic: "Registration limit", before: "Turnover up to ₹12 lakh", now: "Turnover up to ₹1.5 crore" },
      { topic: "Street vendors", before: "FSSAI registration on top of the vending certificate", now: "Registered street vendors are treated as registered with FSSAI" },
    ],
  },

  documentsSection: {
    title: "What to bring for FSSAI registration in Kundrathur",
    lead: "Originals aren't needed. Clear copies or phone photos will do.",
  },
  documents: [
    { icon: "UserRound", title: "For a registration", items: ["Owner's photo ID", "Passport-size photo", "Address proof of the kitchen or shop", "List of the food you sell"], hint: "Working from a rented place? Bring the rental agreement as well." },
    { icon: "Building2", title: "Extra, for a licence", items: ["Business registration proof", "Layout plan of the premises", "Equipment list", "Food safety plan", "Water test report, for manufacturers"], hint: "The list changes with what you make. We confirm yours before you start collecting." },
  ],
  documentsNote: {
    title: "Something missing from the list?",
    sub: "Send what you have today. We'll tell you what else is needed and what can be used in its place.",
    message: "Hi National Filings, here are my documents for FSSAI registration in Kundrathur. What else is needed?",
  },

  mistakesSection: {
    title: "FSSAI slips we catch before your application goes in",
    lead: "Each of these is easy to fix on paper and slow to fix after filing.",
  },
  mistakes: [
    { icon: "MapPinned", title: "Two versions of one address", problem: "The door number on the ID, the rent agreement and the form don't agree.", fix: "We compare every paper and use one address throughout." },
    { icon: "ListTree", title: "Half the menu left out", problem: "The form lists meals, but the shop also sells sweets or packed snacks.", fix: "We go through the full menu with you and add every food category." },
    { icon: "Hourglass", title: "Opening first, applying later", problem: "Selling food without registration can bring penalties and a stop to trading.", fix: "We help you apply while the kitchen is still being set up." },
    { icon: "RefreshCw", title: "Paying someone for a renewal", problem: "Registrations no longer expire, yet owners are still asked for renewal charges.", fix: "We check your status on FoSCoS and tell you only what is really due." },
  ],

  costSection: {
    title: "What you pay for FSSAI registration in Kundrathur",
    lead: "Two separate amounts: one goes to FSSAI, the other is our fee.",
    cta: {
      title: "Want the exact figure for your shop?",
      sub: "Tell us what you sell and your yearly turnover. You'll get both amounts in writing.",
      message: "Hi National Filings, please send me a quote for FSSAI registration in Kundrathur.",
    },
  },
  costs: [
    { icon: "Landmark", label: "Goes to FSSAI", title: "Government fee", line: "Set by the type you need and the number of years you pay for. No renewal fee on top.", highlight: true },
    { icon: "Headset", label: "Goes to us", title: "Filing support", line: "Advice on the type, paperwork, the application and follow-up until it is decided." },
    { icon: "FilePen", label: "Only if needed", title: "Later changes", line: "A new address, new products or a move from registration to a licence." },
  ],

  faqTitle: "Kundrathur food owners ask us about FSSAI",
  faqs: [
    { q: "Can I visit your Kundrathur office to apply for FSSAI registration?", a: "Yes. We are in Karaima Nagar, Kundrathur, open Monday to Saturday from 9 am to 7 pm. Bring copies of your ID, address proof and a list of what you sell, and we can go through the application together." },
    { q: "Who will handle my food registration at National Filings?", a: "One person looks after your application from the first message until it is decided. You can call or WhatsApp them for updates instead of explaining your case again each time." },
    { q: "What does National Filings do once my FSSAI number is issued?", a: "We send you the certificate, explain where to display the number, note when your fee is next due and help if you change your address or add products." },
    { q: "Will I know the full FSSAI cost before you file?", a: "Yes. We give you the FSSAI fee and our own fee as two separate figures in writing. We start only after you agree." },
    { q: "Is my Kundrathur shop small enough for FSSAI registration?", a: "If your yearly turnover is up to ₹1.5 crore, registration is usually the right type. Above that you need a State licence, and above ₹50 crore a Central licence." },
    { q: "Do home cooks in Kundrathur need FSSAI registration?", a: "Yes, if you sell the food. Home cooks who supply meals, cakes, pickles or snacks register the home kitchen they cook in. Cooking for your own family needs nothing." },
    { q: "Do I still have to renew my FSSAI registration?", a: "No. Under the 2026 rules, a registration stays valid unless it is suspended, cancelled or surrendered. The fee still has to be paid, and you can pay for several years together." },
    { q: "I run a food cart. Do I need a separate FSSAI registration?", a: "Not if you are already registered as a street vendor under the Street Vendors Act, 2014. FSSAI then treats you as registered. You must still follow its hygiene rules. If you aren't registered as a vendor, talk to us first." },
    { q: "How long does FSSAI registration in Kundrathur take?", a: "We usually file within one or two days of getting complete documents. After that the timing is up to the department. Registrations tend to be quicker than licences, which can involve an inspection." },
    { q: "Where should I display my FSSAI certificate?", a: "Put it where customers can see it, such as near the billing counter. Packed food must also carry your FSSAI number and logo on the label." },
  ],

  related: nearbyAreas("L2-A1"),
  final: {
    title: "Get your Kundrathur food business registered",
    sub: "Walk in, call or send a message. Tell us what you sell and we'll take it from there.",
    message: "Hi National Filings, I'd like to start my FSSAI registration in Kundrathur.",
  },
  catalogue: ["FSSAI registration in Kundrathur", "FSSAI State licence in Kundrathur", "FSSAI Central licence in Kundrathur", "FSSAI modification in Kundrathur"],
};
