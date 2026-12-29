import { heroTrustPoints } from "@/lib/proof";
import { FSSAI_SERVICE, nearbyAreas } from "../shared";
import type { FoodAreaData } from "./types";

/** L2-A3 · FSSAI Registration in Pammal. Primary keyword: "fssai registration in pammal". Written for first-time owners. */
export const fssaiPammalPage: FoodAreaData = {
  id: "L2-A3",
  service: FSSAI_SERVICE,
  meta: {
    title: "FSSAI Registration in Pammal, Chennai | National Filings",
    description: "First food business? Get FSSAI registration in Pammal with step-by-step help for tiffin centres, home cooks, fruit shops and meat or fish stalls.",
  },
  hero: {
    headline: { line1: "FSSAI Registration", line2Before: "", accent: "in Pammal" },
    sub: "Starting your first food business? We explain FSSAI registration in Pammal in simple words, fill in the form and stay with you until there's a decision.",
    badges: heroTrustPoints,
    whatsapp: "Hi National Filings, I'm new to this and need FSSAI registration in Pammal. Where do I begin?",
  },
  illustration: {
    icon: "UtensilsCrossed",
    kicker: "Pammal, Chennai",
    title: "FSSAI Registration",
    line: "First Food Shop",
    stamp: "Registered",
    chips: ["Questions answered", "Papers sorted", "Form submitted"],
    steps: ["Ask", "Plan", "Gather", "Apply", "Sell"],
  },
  layouts: { why: "icons", process: "cards", who: "tiles", types: "table", changes: "compare", documents: "checklist", mistakes: "rows", costs: "cards" },

  why: {
    title: "FSSAI help in Pammal for first-time food sellers",
    lead: "You know the food. We know the forms.",
    items: [
      { icon: "MessageCircle", title: "Plain answers", line: "No legal terms. Ask anything, even if it feels too basic." },
      { icon: "Home", title: "Home kitchens welcome", line: "Selling from your own kitchen is fine. We register it as your food premises." },
      { icon: "FilePen", title: "We do the typing", line: "You never have to work through the government portal yourself." },
      { icon: "Eye", title: "Nothing hidden from you", line: "You read the completed form before it goes to the department." },
      { icon: "Wallet", title: "No surprise charges", line: "If something extra comes up, we ask before we do it." },
      { icon: "CalendarClock", title: "Reminders afterwards", line: "We tell you when the next FSSAI fee is coming up." },
    ],
    cta: {
      title: "Only at the idea stage?",
      sub: "That's a good time to ask. We'll explain what FSSAI expects before you rent a shop or buy equipment.",
      message: "Hi National Filings, I have a food business idea in Pammal. What should I know about FSSAI?",
    },
  },

  process: {
    title: "Five steps to FSSAI registration in Pammal",
    lead: "Never applied for anything like this? Here is the whole path.",
  },
  steps: [
    { title: "Ask your questions", time: "A phone call or chat", sub: "Tell us your idea, the food you'll sell and the place you'll make it." },
    { title: "Get your list", time: "Same day", sub: "A short list of papers that fits your business, and both fees." },
    { title: "Gather the papers", time: "Up to you", sub: "Most people already have them at home. Send them as you find them." },
    { title: "Check the form", time: "1-2 days after papers", sub: "We fill it in, you check names and address, then we apply on FoSCoS." },
    { title: "Receive your number", time: "Once approved", sub: "You get the certificate, and we show you where the number has to appear." },
  ],
  processNote: "Approval is the department's decision, so its date isn't in our hands. We share every update we get.",

  who: {
    title: "Small food businesses in Pammal that need FSSAI",
    lead: "Selling cooked, fresh or raw food counts, from a shop, a stall or your home.",
    photos: [
      { icon: "Soup", title: "Tiffin centres", line: "Idli, dosa, vada and evening snacks.", image: "https://images.unsplash.com/photo-1787024231387-edccb8c44700?auto=format&fit=crop&w=1600&q=90", alt: "Idli and vada on a banana leaf with a dosa behind", credit: "Susmitha Veganosaurus / Unsplash" },
      { icon: "Home", title: "Home-cooked meal sellers", line: "Lunch boxes and monthly meal plans.", image: "https://images.unsplash.com/photo-1725483990551-d9268479f3f4?auto=format&fit=crop&w=1600&q=90", alt: "Sambar with drumstick being ladled from a pressure cooker", credit: "fuseviews / Unsplash" },
      { icon: "Leaf", title: "Fruit and vegetable shops", line: "Fresh produce is food too.", image: "https://images.unsplash.com/photo-1789828997580-af8201e4e6f1?auto=format&fit=crop&w=1600&q=90", alt: "Rows of apples, sweet limes and pomegranates on a stall", credit: "Sai Kumar / Unsplash" },
      { icon: "Store", title: "Meat, fish and egg stalls", line: "Raw items sold by weight or piece.", image: "https://images.unsplash.com/photo-1611214774777-3d997a9d0e35?auto=format&fit=crop&w=1600&q=90", alt: "Fresh fish laid out on ice", credit: "Tapan Kumar Choudhury / Unsplash" },
    ],
    also: "School and office canteens, hostels with a mess, cool drink shops, ration and grocery sellers and party-order cooks are included too.",
  },

  types: {
    title: "FSSAI types explained for new Pammal businesses",
    lead: "There are three. Your expected sales in a year point to the right one.",
    items: [
      { name: "FSSAI registration", limit: "Sales up to ₹1.5 crore", line: "Almost every first shop or home kitchen begins here." },
      { name: "State licence", limit: "Over ₹1.5 crore, up to ₹50 crore", line: "For a business that has grown well past a single small outlet." },
      { name: "Central licence", limit: "Over ₹50 crore", line: "Not something a new small business needs to plan for." },
    ],
    note: "₹1.5 crore a year is about ₹12.5 lakh a month in sales. If you expect less than that, registration is normally the one.",
    cta: {
      title: "Can't guess your sales yet?",
      sub: "Tell us your prices and how many customers you expect in a day. We'll help you reach a fair estimate.",
      message: "Hi National Filings, I can't estimate my yearly sales yet. Which FSSAI type should I take in Pammal?",
    },
  },

  changes: {
    title: "Heard different FSSAI rules? Here is what is current",
    lead: "Friends who registered years ago followed older rules. These changed in 2026.",
    items: [
      { topic: "Expiry date", before: "Pick a period, then renew", now: "No expiry. It continues unless suspended, cancelled or surrendered" },
      { topic: "Small business", before: "Sales up to ₹12 lakh a year", now: "Sales up to ₹1.5 crore a year" },
      { topic: "Yearly fee", before: "Paid along with the renewal", now: "Still payable, for one year or several years together" },
    ],
  },

  documentsSection: {
    title: "Papers for FSSAI registration in Pammal",
    lead: "Start with the first column. The other two apply only to some businesses.",
  },
  documents: [
    { icon: "UserRound", title: "Every new applicant", items: ["Aadhaar or another photo ID", "A recent passport-size photo", "Proof of the place you'll use", "The foods you plan to sell"], hint: "A handwritten food list is enough for us to start." },
    { icon: "Home", title: "If the place isn't yours", items: ["Rental agreement, if you rent", "Owner's name and contact", "A consent letter, where asked for"], hint: "We give you the wording for the letter." },
    { icon: "Building2", title: "If you need a licence", items: ["Firm or company papers", "Drawing of the kitchen", "Equipment details", "Food safety plan"], hint: "Skip this column for a registration." },
  ],
  documentsNote: {
    title: "Is the address proof in a parent's or spouse's name?",
    sub: "This is common with home kitchens. Send it to us and we'll tell you what to add.",
    message: "Hi National Filings, the address proof for my Pammal kitchen is in a family member's name. What should I add for FSSAI?",
  },

  mistakesSection: {
    title: "First-time FSSAI mistakes and how to avoid them",
    lead: "Nobody tells new owners these things. So we do.",
  },
  mistakes: [
    { icon: "Home", title: "“It's only from home”", problem: "Owners assume a home kitchen is too small to count.", fix: "If you sell the food, we register the kitchen, whatever its size." },
    { icon: "TrendingUp", title: "Guessing the wrong type", problem: "A new shop applies for a licence it doesn't need.", fix: "We work out your likely sales first, then choose." },
    { icon: "Globe", title: "Paying on a lookalike site", problem: "Private websites can look like the official FSSAI portal.", fix: "We file only on FoSCoS and share the application number with you." },
    { icon: "ReceiptText", title: "Printing packs too early", problem: "Labels are printed before the FSSAI number arrives.", fix: "We tell you to hold the print order until the number is issued." },
  ],

  costSection: {
    title: "FSSAI registration cost in Pammal, in simple terms",
    lead: "Know the full amount before you spend on anything else.",
    cta: {
      title: "Working with a small budget?",
      sub: "Tell us what you plan to sell. We'll give you the total first, so you can decide calmly.",
      message: "Hi National Filings, what is the total cost of FSSAI registration for a small food business in Pammal?",
    },
  },
  costs: [
    { icon: "Landmark", label: "Government", title: "The FSSAI fee", line: "Registration has the lowest fee of the three types. You choose how many years to pay for.", highlight: true },
    { icon: "Headset", label: "National Filings", title: "Our help", line: "Guidance, the form, the filing and answering the department's questions." },
    { icon: "Package", label: "Your choice", title: "Signboard and labels", line: "Printing your FSSAI number on a board or pack is arranged by you, with any printer." },
  ],

  faqTitle: "New to FSSAI? Questions from Pammal",
  faqs: [
    { q: "I have never filed anything online. Can National Filings do all of it for me?", a: "Yes. You send photos of your papers and answer a few questions. We create the application, show you the filled form and submit it. You only need your phone for any code sent to your number." },
    { q: "Where is the National Filings office nearest to Pammal?", a: "Our office is at Karaima Nagar, Kundrathur, on the Pallavaram to Kundrathur main road. You can visit from Monday to Saturday, 9 am to 7 pm, or finish everything by phone and WhatsApp." },
    { q: "Will you tell me if I don't need FSSAI registration?", a: "Yes. If your work doesn't involve making, storing, moving or selling food, or you are already covered in another way, we'll say so and won't charge you for a filing." },
    { q: "Can I talk to National Filings before my shop is ready?", a: "Please do. Early advice helps you choose a suitable place, keep the right papers and set your opening date. Asking doesn't commit you to anything." },
    { q: "Can I get FSSAI registration in Pammal for a rented home?", a: "Yes. The application is for the address where the food is made, whether you own it or rent it. Keep the rental agreement ready, as a consent letter from the owner may be asked for." },
    { q: "Do fruit, vegetable and fish sellers need FSSAI?", a: "Yes. The food law covers fresh and raw food as well as cooked food. Meat shops may also need permission from the local body, so check that alongside FSSAI." },
    { q: "Is FSSAI registration enough to open a food shop?", a: "Not always. Depending on the shop, you may also need a trade licence from the local body, shop registration or GST. We can check which of these apply to you." },
    { q: "Can the FSSAI registration be in my name if I have no company?", a: "Yes. One person running the business can apply in their own name with an ID and address proof. You don't have to form a company for this." },
    { q: "What does an FSSAI number look like?", a: "It is a 14-digit number printed on your registration certificate or licence. Customers can use it to look up your business on the FoSCoS website." },
    { q: "Someone called offering an instant FSSAI certificate. Should I pay?", a: "Be careful. Applications go through the FoSCoS portal and are decided by the food safety department, so nobody outside it can promise an instant approval. Ask for the application number and check its status yourself." },
  ],

  related: nearbyAreas("L2-A3"),
  final: {
    title: "Start your Pammal food business the right way",
    sub: "Tell us your idea in a line or two. We'll reply with the next step.",
    message: "Hi National Filings, I'm starting a food business in Pammal and want to register with FSSAI.",
  },
  catalogue: ["FSSAI registration in Pammal", "Home kitchen FSSAI registration in Pammal", "FSSAI State licence in Pammal", "FSSAI modification in Pammal"],
};
