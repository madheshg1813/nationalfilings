import { heroTrustPoints } from "@/lib/proof";
import { FSSAI_SERVICE, nearbyAreas } from "../shared";
import type { FoodAreaData } from "./types";

/** L2-A10 · FSSAI Registration in Gerugambakkam. Primary keyword: "fssai registration in gerugambakkam". Written for grocery and retail shops. */
export const fssaiGerugambakkamPage: FoodAreaData = {
  id: "L2-A10",
  service: FSSAI_SERVICE,
  meta: {
    title: "FSSAI Registration in Gerugambakkam | National Filings",
    description: "Run a grocery, supermarket, milk or fruit shop? Get FSSAI registration in Gerugambakkam with simple document checks and help from filing to approval.",
  },
  hero: {
    headline: { line1: "FSSAI Registration", line2Before: "", accent: "in Gerugambakkam" },
    sub: "Groceries, milk, fruit or packed food on your shelves? Your shop needs FSSAI registration in Gerugambakkam, and we'll get the application done.",
    badges: heroTrustPoints,
    whatsapp: "Hi National Filings, I have a grocery or food shop in Gerugambakkam and need FSSAI registration.",
  },
  illustration: { icon: "UtensilsCrossed", kicker: "Gerugambakkam, Chennai", title: "Food Retail Shop", line: "Open for Shoppers", stamp: "Registered", chips: ["Shop address checked", "Shelves listed", "Counter copy sent"], steps: ["Shop", "Stock", "Papers", "File", "Display"] },
  layouts: { why: "panel", process: "cards", who: "tiles", types: "table", changes: "notes", documents: "cards", mistakes: "cards", costs: "cards" },

  why: {
    title: "FSSAI registration for Gerugambakkam shop owners",
    lead: "You can't leave the counter for long. You won't need to.",
    items: [
      { icon: "Store", title: "Made for shopkeepers", line: "We ask about your shelves, not technical food codes. Finding the codes is our job." },
      { icon: "Clock", title: "Fits quiet hours", line: "Call or message when the shop is empty and pick up again later." },
      { icon: "ScrollText", title: "Shop papers together", line: "Trade licence, shop registration, GST and FSSAI can be reviewed in one go." },
      { icon: "BadgeCheck", title: "Good for customers", line: "A certificate at the billing counter shows shoppers that your store is registered." },
    ],
    cta: { title: "Taking over an existing shop?", sub: "Don't assume the old FSSAI number comes with it. Ask us before you start billing.", message: "Hi National Filings, I'm taking over a shop in Gerugambakkam. What happens to its FSSAI number?" },
    chat: ["I have a grocery shop in Gerugambakkam. Do I need FSSAI?", "Yes. Do you sell only packed items, or loose ones too?", "Shop photo and rent agreement", "Got it. We've listed both on the form.", "All correct"],
  },

  process: { title: "FSSAI for your Gerugambakkam shop, step by step", lead: "Everything can happen while the shop stays open." },
  steps: [
    { title: "Tell us your stock", time: "During a quiet hour", sub: "Groceries, dairy, frozen items, fruit, snacks or anything made in the shop." },
    { title: "Confirm the type", time: "Same day", sub: "Your yearly billing shows whether registration is enough." },
    { title: "Photograph the papers", time: "Whenever free", sub: "ID, your photo and shop address proof, taken on your phone." },
    { title: "Say yes to the form", time: "1-2 days after papers", sub: "We send it as a simple summary. Reply yes, and it goes to FoSCoS." },
    { title: "Put it at the counter", time: "On approval", sub: "Print the certificate and place it where shoppers can see it." },
  ],
  processNote: "We control how fast your file is prepared. The approval date comes from the department.",

  who: {
    title: "Shops in Gerugambakkam that need FSSAI registration",
    lead: "Even when every item on the shelf comes sealed from another company.",
    photos: [
      { icon: "ShoppingCart", title: "Grocery shops and supermarkets", line: "Packed, loose and frozen items.", image: "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=1600&q=90", alt: "Supermarket aisle with stocked shelves", credit: "Franki Chamaki / Unsplash" },
      { icon: "Coffee", title: "Milk and dairy booths", line: "Milk, curd, paneer and ghee.", image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=1600&q=90", alt: "Milk being poured from a jug into a glass", credit: "Eiliv Aceron / Unsplash" },
      { icon: "Leaf", title: "Fruit stores", line: "Fresh, cut or exotic fruit.", image: "https://images.unsplash.com/photo-1583258292688-d0213dc5a3a8?auto=format&fit=crop&w=1600&q=90", alt: "Oranges, apples and lemons on store shelves", credit: "Gemma C / Unsplash" },
      { icon: "Gem", title: "Dry fruit and date shops", line: "Sold loose by weight or in gift packs.", image: "https://images.unsplash.com/photo-1710857397974-f0617001c39e?auto=format&fit=crop&w=1600&q=90", alt: "Dried fruits and nuts displayed for sale", credit: "Hasmik Ghazaryan Olson / Unsplash" },
    ],
    also: "Medical shops selling health drinks, petty shops, water can dealers, organic stores, oil shops and food counters inside larger stores are included.",
  },

  types: {
    title: "Registration or licence for a Gerugambakkam shop?",
    lead: "Look at your total billing for the year, food items included.",
    items: [
      { name: "FSSAI registration", limit: "Billing up to ₹1.5 crore", line: "Fits most neighbourhood groceries, milk booths and fruit shops." },
      { name: "State licence", limit: "Billing from ₹1.5 crore to ₹50 crore", line: "Common for busy supermarkets and stores with several counters." },
      { name: "Central licence", limit: "Billing beyond ₹50 crore", line: "For large retail chains." },
    ],
    note: "A shop billing about ₹40,000 a day comes close to the first limit in a year. Check once if you're near that.",
    cta: { title: "Don't know your yearly billing?", sub: "Your GST returns or billing software will show it. Send us a screenshot and we'll read it for you.", message: "Hi National Filings, please check my shop's yearly billing for FSSAI. It's in Gerugambakkam." },
  },

  changes: {
    title: "Shop owners: how FSSAI works from 2026",
    lead: "Useful if your certificate has been on the wall for some years.",
    items: [
      { topic: "The old date doesn't end it", before: "", now: "Active registrations and licences now continue without renewal unless suspended, cancelled or surrendered." },
      { topic: "Smaller papers for more shops", before: "", now: "With the limit at ₹1.5 crore, shops that once needed a State licence may now fit a registration." },
      { topic: "Your fee keeps it active", before: "", now: "Pay for one year or many. What matters is not letting the payment lapse." },
    ],
  },

  documentsSection: { title: "Shop documents for FSSAI in Gerugambakkam", lead: "Most shopkeepers can send the first set in one sitting." },
  documents: [
    { icon: "Store", title: "For a shop registration", items: ["Shop owner's ID proof", "Shop owner's photo", "Rent agreement or tax receipt of the shop", "Main items sold, packed and loose"], hint: "A photo of the shop front helps us get the name right." },
    { icon: "ShoppingCart", title: "Added for a larger store", items: ["Firm, LLP or company papers", "Store layout with storage and cold area", "Freezers, scales and other equipment", "Food safety plan"], hint: "Needed only when billing puts you in the licence range." },
  ],
  documentsNote: { title: "Shop number changed or not on the bill?", sub: "It happens in newer layouts. Send what you have and we'll suggest an accepted proof.", message: "Hi National Filings, my shop address proof in Gerugambakkam has a problem. What can I use for FSSAI?" },

  mistakesSection: { title: "FSSAI mistakes we see grocery and retail shops make", lead: "Simple things, easily missed at a busy counter." },
  mistakes: [
    { icon: "Package", title: "“Everything is packed, so I'm exempt”", problem: "Owners think the brand's FSSAI number covers the shop.", fix: "The brand covers the product. We register your shop as the seller." },
    { icon: "ListTree", title: "Loose items not mentioned", problem: "Dal, oil or snacks are sold loose, but only packed food is declared.", fix: "We ask about loose and repacked items and add them." },
    { icon: "UserRound", title: "Trading on the last owner's certificate", problem: "The frame on the wall carries somebody else's name.", fix: "We sort out a record in your name before it's questioned." },
    { icon: "CalendarClock", title: "Expired stock on the shelf", problem: "A valid certificate won't help if old packets are found.", fix: "We share a short shelf-check routine you can give your staff." },
  ],

  costSection: {
    title: "FSSAI cost for a shop in Gerugambakkam",
    lead: "For most small shops, it's a modest yearly expense.",
    cta: { title: "Ask for your shop's cost", sub: "Send your shop type and approximate monthly billing. We'll message you both fees.", message: "Hi National Filings, what will FSSAI cost for my shop in Gerugambakkam?" },
  },
  costs: [
    { icon: "Landmark", label: "Official", title: "Fee paid to FSSAI", line: "Set for your type, by year. Pay several years ahead if you'd rather not think about it.", highlight: true },
    { icon: "Store", label: "Service", title: "Shop filing", line: "Stock listing, papers, application and follow-up by our team." },
    { icon: "ScrollText", label: "If you need them", title: "Other shop papers", line: "Trade licence, shop registration or GST, each with its own quote." },
  ],

  faqTitle: "Questions from Gerugambakkam shopkeepers",
  faqs: [
    { q: "Can National Filings arrange all the papers for my new shop?", a: "Yes. Besides FSSAI, we help with the trade licence, shop and establishment registration, GST and Udyam. We check which ones your shop needs before quoting." },
    { q: "Do I have to close my shop to meet National Filings?", a: "No. Send papers from the counter and speak to us whenever there's a gap between customers. You'd need to visit only if you prefer to discuss it in person." },
    { q: "Will National Filings tell me when my shop's FSSAI fee is due?", a: "Yes. We note how many years you've paid for and message you before the paid period ends, so there's time to pay without a rush." },
    { q: "Can National Filings read the FSSAI letter I received?", a: "Yes. Send a photo of the letter or a screenshot of the message. We'll explain what it asks for, how long you have and how to reply." },
    { q: "Does a small grocery shop in Gerugambakkam need FSSAI?", a: "Yes. Retail is a covered food activity, whatever the size of the shop. A registration is generally enough until yearly sales cross ₹1.5 crore." },
    { q: "Does a medical shop need FSSAI?", a: "Yes, if it sells food items such as health drinks, baby food, supplements or biscuits. The drug licence covers medicines only." },
    { q: "I only sell branded packed food. Isn't the company's FSSAI enough?", a: "No. The number on the packet belongs to the maker or marketer. The shop that stores and sells it needs a number of its own." },
    { q: "Can I repack dal and spices in my shop's own covers?", a: "Repacking is a separate activity and should be included in your record. The packs also need proper labels, with the FSSAI details, weight and dates." },
    { q: "I bought a running shop. Can I use its old FSSAI number?", a: "Not in the earlier owner's name. Tell the seller to share the certificate, and check with us whether the record can be modified or a new one is needed." },
    { q: "Do water can dealers need FSSAI?", a: "Yes. Packaged drinking water counts as food, so storing and selling cans is covered. Buy from a plant with a valid licence, and keep the cans in a clean, shaded place." },
  ],

  related: nearbyAreas("L2-A10"),
  final: { title: "Register your Gerugambakkam shop this week", sub: "Send a photo of your shop front and tell us what you sell. We'll handle the rest.", message: "Hi National Filings, please register my shop in Gerugambakkam with FSSAI." },
  catalogue: ["FSSAI registration in Gerugambakkam", "Grocery shop FSSAI in Gerugambakkam", "Supermarket FSSAI licence in Gerugambakkam", "FSSAI modification in Gerugambakkam"],
};
