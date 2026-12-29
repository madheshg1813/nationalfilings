import { heroTrustPoints } from "@/lib/proof";
import { FSSAI_SERVICE, nearbyAreas } from "../shared";
import type { FoodAreaData } from "./types";

/** L2-A8 · FSSAI Registration in Mangadu. Primary keyword: "fssai registration in mangadu". Written for homemade food sold in packs. */
export const fssaiMangaduPage: FoodAreaData = {
  id: "L2-A8",
  service: FSSAI_SERVICE,
  meta: {
    title: "FSSAI Registration in Mangadu, Chennai | National Filings",
    description: "Turn homemade sweets, murukku, podi and vadam into a registered business. FSSAI registration in Mangadu with help on forms, labels and first orders.",
  },
  hero: {
    headline: { line1: "FSSAI Registration", line2Before: "", accent: "in Mangadu" },
    sub: "Do people already ask for your sweets, murukku or podi? With FSSAI registration in Mangadu, you can sell your homemade food as a proper business.",
    badges: heroTrustPoints,
    whatsapp: "Hi National Filings, I make food at home in Mangadu and want to sell it with FSSAI registration.",
  },
  illustration: { icon: "UtensilsCrossed", kicker: "Mangadu, Chennai", title: "Homemade Foods", line: "From Our Kitchen", stamp: "Registered", chips: ["Recipes listed", "Kitchen address added", "Label number ready"], steps: ["Recipe", "List", "Papers", "Apply", "Pack"] },
  layouts: { why: "panel", process: "timeline", who: "tiles", types: "table", changes: "compare", documents: "checklist", mistakes: "rows", costs: "cards" },

  why: {
    title: "We help Mangadu home food makers register with FSSAI",
    lead: "You don't need a factory, a shop or a company to begin.",
    items: [
      { icon: "Home", title: "Your kitchen is enough", line: "We register the home where you cook. No separate unit is needed for a small start." },
      { icon: "HeartHandshake", title: "Patient guidance", line: "We go step by step over the phone, and a family member can join the call." },
      { icon: "ScrollText", title: "Help with the first label", line: "We list what must be printed on a packet, so your printer gets it right." },
      { icon: "Coins", title: "Start small", line: "Take the basic registration now and move up only if your sales call for it." },
    ],
    cta: { title: "Selling only to neighbours so far?", sub: "That's how many food businesses begin. Tell us what you make and we'll explain when to register.", message: "Hi National Filings, I sell homemade food to neighbours in Mangadu. Should I register with FSSAI?" },
    chat: ["I make murukku and podi at home. Can I sell in shops?", "Yes, once you have FSSAI. How much do you make in a month?", "Product list and house address", "Good. You need the basic registration.", "Let's start"],
  },

  process: { title: "From home recipe to FSSAI number in Mangadu", lead: "Keep cooking. We'll take care of the form." },
  steps: [
    { title: "Name your products", time: "A short call", sub: "Tell us what you make, how you pack it and who buys it." },
    { title: "Learn what applies", time: "Same day", sub: "We confirm the type, the fees and whether your packing needs a label." },
    { title: "Find your papers", time: "No rush", sub: "ID, photo and address proof of the house. We check each one for you." },
    { title: "Hear the form read out", time: "1-2 days after papers", sub: "Prefer not to read online forms? We go through it with you, then file." },
    { title: "Pack with your number", time: "After approval", sub: "Print the number and logo on your packets and start supplying shops." },
  ],
  processNote: "The food safety department approves each application in its own time. Please don't print packets until the number arrives.",

  who: {
    title: "Homemade foods from Mangadu that need FSSAI to sell",
    lead: "The recipe can be your grandmother's. The packet still needs a number.",
    photos: [
      { icon: "Soup", title: "Murukku and festival snacks", line: "Seedai, thattai, mixture and more.", image: "https://images.unsplash.com/photo-1709091052718-3cb8a990edfa?auto=format&fit=crop&w=1600&q=90", alt: "Plate of homemade murukku beside a brass pot", credit: "Sharvina Aathymoolam / Unsplash" },
      { icon: "Gem", title: "Sweets for special days", line: "Boxes for festivals, weddings and gifts.", image: "https://images.unsplash.com/photo-1605194000384-439c3ced8d15?auto=format&fit=crop&w=1600&q=90", alt: "Round syrup-soaked sweets on a dark plate", credit: "Prchi Palwe / Unsplash" },
      { icon: "Package", title: "Vadam, appalam and fryums", line: "Dried items sold loose or in packets.", image: "https://images.unsplash.com/photo-1788632518107-cdcccc04b7c9?auto=format&fit=crop&w=1600&q=90", alt: "Colourful tube-shaped fryums in a pile", credit: "Zoshua Colah / Unsplash" },
      { icon: "Leaf", title: "Jaggery and traditional foods", line: "Karupatti, health mixes and millets.", image: "https://images.unsplash.com/photo-1788238025855-55581a2ed354?auto=format&fit=crop&w=1600&q=90", alt: "Pieces of jaggery on a small metal plate", credit: "Ashwini Chaudhary (Monty) / Unsplash" },
    ],
    also: "Thokku, idli podi, vathal, homemade chocolates, cookies, squashes, ghee and self-help group products fall under the same rule.",
  },

  types: {
    title: "The FSSAI type most Mangadu home makers need",
    lead: "It's nearly always the first row. The others are here so you know what comes later.",
    items: [
      { name: "Basic registration", limit: "Yearly sales up to ₹1.5 crore", line: "Right for homemade food sold directly, through shops or on order." },
      { name: "State licence", limit: "Yearly sales over ₹1.5 crore, up to ₹50 crore", line: "Think about it when home production turns into a proper unit." },
      { name: "Central licence", limit: "Yearly sales over ₹50 crore", line: "Only for very large food companies." },
    ],
    note: "Selling only during festivals? Your total for the year still decides the type, and it is likely to be a registration.",
    cta: { title: "Have you been told you need a costly licence?", sub: "Check with us first. For small home production, a registration is normally enough.", message: "Hi National Filings, I make food at home in Mangadu. Do I need a registration or a licence?" },
  },

  changes: {
    title: "FSSAI became simpler for home makers in 2026",
    lead: "If you put off registering because of renewals, look again.",
    items: [
      { topic: "Renewing", before: "A fresh application before the date ran out", now: "None. The registration continues unless it's suspended, cancelled or surrendered" },
      { topic: "Home business limit", before: "₹12 lakh of sales in a year", now: "₹1.5 crore of sales in a year" },
      { topic: "Paying the fee", before: "Tied to the period you picked", now: "Pay for a year or for several years, whenever convenient" },
    ],
  },

  documentsSection: { title: "What Mangadu home kitchens need for FSSAI", lead: "Tick what you have. Most homes will have the first list already." },
  documents: [
    { icon: "UserRound", title: "From you", items: ["Aadhaar or voter ID", "One photograph", "A working mobile number", "An email ID, or we help you make one"], hint: "Keep the phone nearby for codes." },
    { icon: "Home", title: "About the house", items: ["Electricity bill or tax receipt", "Rent agreement, if on rent", "A letter from the owner, if asked for"], hint: "Joint family home? Tell us whose name is on the bill." },
    { icon: "Package", title: "About the food", items: ["Names of all items", "How each one is packed", "Main ingredients"], hint: "You don't have to share your secret recipe." },
  ],
  documentsNote: { title: "Working as a self-help group?", sub: "Tell us the group's name and where the food is made. We'll explain whose name to apply in.", message: "Hi National Filings, we are a self-help group near Mangadu making food products. How do we get FSSAI?" },

  mistakesSection: { title: "Homemade food and FSSAI: common slip-ups", lead: "Shops may refuse your packets because of these." },
  mistakes: [
    { icon: "ReceiptText", title: "A packet with only a phone number", problem: "Shops hesitate to stock packs with no FSSAI number, date or ingredients.", fix: "We give you a simple list of details for the label." },
    { icon: "ListTree", title: "One product on the form", problem: "You register for murukku and later sell sweets and podi too.", fix: "We include everything you make now and plan to make soon." },
    { icon: "UserRound", title: "Applying in the wrong name", problem: "A relative's name is used, though someone else runs the work.", fix: "We help you choose the person who really runs the business." },
    { icon: "Hourglass", title: "Printing a guess for best before", problem: "The date is copied from another brand's packet.", fix: "We explain why it needs a proper basis and where testing can help." },
  ],

  costSection: {
    title: "What Mangadu home makers pay for FSSAI",
    lead: "Know the cost first, then decide. There's no pressure to begin.",
    cta: { title: "Tell us what you make", sub: "We'll reply with the government fee and our fee for a home kitchen.", message: "Hi National Filings, how much does FSSAI cost for a home food business in Mangadu?" },
  },
  costs: [
    { icon: "Landmark", label: "Government", title: "Basic registration fee", line: "The smallest FSSAI fee, charged for each year you choose.", highlight: true },
    { icon: "HeartHandshake", label: "Our service", title: "Guidance and filing", line: "Calls, document check, the form and updates until it's decided." },
    { icon: "Package", label: "Paid to others", title: "Labels and packing", line: "Your printer and packing supplier charge separately. We only guide you on the details." },
  ],

  faqTitle: "Mangadu home food makers want to know",
  faqs: [
    { q: "Can my daughter or son speak to National Filings for me?", a: "Of course. Many owners prefer a family member to handle messages. We only need your confirmation before filing, because the registration will be in your name." },
    { q: "Does National Filings explain FSSAI in Tamil?", a: "Tell us which language you're comfortable with when you call. We'll arrange for the form and the steps to be explained to you in simple words before anything is filed." },
    { q: "Will National Filings help with my first food label?", a: "Yes. We give you a list of what to print, such as product name, ingredients, weight, dates, your address and the FSSAI logo and number. Your printer can design around it." },
    { q: "Can I meet someone from National Filings near Mangadu?", a: "Yes, at our office in Karaima Nagar, Kundrathur. Bring a sample packet or your product list. It's open from Monday to Saturday, 9 am to 7 pm." },
    { q: "I sell homemade sweets in Mangadu only at Deepavali. Must I register?", a: "Yes. Seasonal selling is still selling. Apply well before the festival, because orders come in a rush and labels take time to print." },
    { q: "Will an officer visit my house for FSSAI registration?", a: "Under the 2026 rules, a basic registration no longer needs an inspection first. An officer can still visit later, so keep the cooking area clean, store ingredients covered and away from the floor, and have your water source details ready." },
    { q: "Can I use my family kitchen for a registered food business?", a: "Yes, small makers commonly do. Keep the ingredients and packed goods for sale separate from household items, and don't cook for sale when someone handling the food is ill." },
    { q: "How do I decide the best before date for homemade snacks?", a: "It should be based on how long your product stays safe and good in its packing. A food laboratory can test this. Avoid copying a date from another product, as recipes and packing differ." },
    { q: "Can a self-help group get one FSSAI registration?", a: "Yes, when the group makes food together at one place as one business. If members cook in their own homes and sell on their own, each kitchen needs to be looked at separately." },
    { q: "Can I supply homemade food to supermarkets with a basic registration?", a: "Yes, a basic registration lets you supply shops while your sales are within the limit. Supermarkets may also ask for GST, barcodes or test reports, depending on their own policy." },
  ],

  related: nearbyAreas("L2-A8"),
  final: { title: "Your recipe is ready. Let's register it in Mangadu", sub: "Tell us what you make at home. We'll guide you from there.", message: "Hi National Filings, I want FSSAI registration for my homemade food in Mangadu." },
  catalogue: ["FSSAI registration in Mangadu", "Homemade food FSSAI in Mangadu", "FSSAI State licence in Mangadu", "FSSAI modification in Mangadu"],
};
