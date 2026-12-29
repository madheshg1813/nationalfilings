import { heroTrustPoints } from "@/lib/proof";
import { FSSAI_SERVICE, nearbyAreas } from "../shared";
import type { FoodAreaData } from "./types";

/** L2-A5 · FSSAI Registration in Chromepet. Primary keyword: "fssai registration in chromepet". Written for cafes and eateries with an opening date. */
export const fssaiChromepetPage: FoodAreaData = {
  id: "L2-A5",
  service: FSSAI_SERVICE,
  meta: {
    title: "FSSAI Registration in Chromepet, Chennai | National Filings",
    description: "Opening a cafe or eatery? Plan your FSSAI registration in Chromepet around your launch date, with papers, filing and follow-up handled for you.",
  },
  hero: {
    headline: { line1: "FSSAI Registration", line2Before: "", accent: "in Chromepet" },
    sub: "Opening a cafe, fast food counter or dessert shop? We plan your FSSAI registration in Chromepet around your launch, so paperwork isn't left to the last week.",
    badges: heroTrustPoints,
    whatsapp: "Hi National Filings, I'm opening an eatery in Chromepet and need FSSAI registration.",
  },
  illustration: { icon: "UtensilsCrossed", kicker: "Chromepet, Chennai", title: "FSSAI Certificate", line: "Opening Week", stamp: "Ready", chips: ["Launch date noted", "Menu listed", "Board ready"], steps: ["Date", "Menu", "Papers", "File", "Launch"] },
  layouts: { why: "icons", process: "timeline", who: "cards", types: "table", changes: "notes", documents: "checklist", mistakes: "cards", costs: "cards" },

  why: {
    title: "FSSAI registration planned around your Chromepet launch",
    lead: "Fit-out, staff and suppliers need your attention. Leave this part with us.",
    items: [
      { icon: "CalendarCheck", title: "Your date comes first", line: "We work backwards from opening day and tell you when papers are needed." },
      { icon: "ListTree", title: "Menu read line by line", line: "Coffee, burgers, chaat and ice cream can fall under different food categories." },
      { icon: "Layers", title: "Linked papers in order", line: "Trade licence, GST and shop registration can be planned along with FSSAI." },
      { icon: "Signature", title: "Partners handled neatly", line: "Two or three owners? We confirm who signs and whose ID is needed." },
      { icon: "Clock", title: "Short, useful updates", line: "You hear from us when something moves or when we need something." },
      { icon: "Store", title: "Display advice", line: "We tell you where the certificate should go before the interiors are finished." },
    ],
    cta: { title: "Do you have an opening date?", sub: "Share it with your menu. We'll tell you whether the FSSAI timing looks comfortable or tight.", message: "Hi National Filings, my Chromepet outlet opens soon. Is there enough time for FSSAI?" },
  },

  process: { title: "FSSAI steps before your Chromepet outlet opens", lead: "Begin once the address is final. The rest can run beside your fit-out." },
  steps: [
    { title: "Fix the address", time: "Before you start", sub: "FSSAI is tied to the premises, so the rent agreement comes first." },
    { title: "Share the menu", time: "Even a draft works", sub: "We match each item with a food category and suggest what to include." },
    { title: "Send the papers", time: "During fit-out", sub: "ID, photo and address proof, plus kitchen details if you need a licence." },
    { title: "Confirm and file", time: "1-2 days after papers", sub: "You check the spelling of your brand and address, and we submit on FoSCoS." },
    { title: "Open with your number", time: "After approval", sub: "Display the certificate and share the number with delivery apps." },
  ],
  processNote: "We can speed up our own work, not the department's. Leave some room between filing and your opening day.",

  who: {
    title: "Cafes and eateries in Chromepet that need FSSAI",
    lead: "Counter service, seating or takeaway only, the rule is the same.",
    photos: [
      { icon: "Coffee", title: "Cafes and coffee bars", line: "Drinks, bakes and light meals.", image: "https://images.unsplash.com/photo-1442975631115-c4f7b05b8a2c?auto=format&fit=crop&w=1600&q=90", alt: "Cafe counter with menu boards and a seated customer", credit: "Jazmin Quaynor / Unsplash" },
      { icon: "UtensilsCrossed", title: "Burger and fast food outlets", line: "Own brand or franchise.", image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=1600&q=90", alt: "Burger with lettuce and tomato beside a cup of fries", credit: "Mike / Unsplash" },
      { icon: "Sparkles", title: "Ice cream and dessert shops", line: "Scoops, waffles, cakes and shakes.", image: "https://images.unsplash.com/photo-1633933358116-a27b902fad35?auto=format&fit=crop&w=1600&q=90", alt: "Strawberry ice cream cones on a plate", credit: "Svitlana / Unsplash" },
      { icon: "Store", title: "Chaat and pani puri counters", line: "Small counters with quick turnover.", image: "https://images.unsplash.com/photo-1647144013544-2617adc86729?auto=format&fit=crop&w=1600&q=90", alt: "Plate of filled pani puri shells", credit: "Sandip Karangiya / Unsplash" },
    ],
    also: "Pizza shops, momo stalls, food courts, bubble tea counters, food trucks and pop-up stalls need cover as well.",
  },

  types: {
    title: "Which FSSAI type suits a new Chromepet eatery?",
    lead: "New outlets have no past sales, so a sensible first-year estimate is used.",
    items: [
      { name: "Registration", limit: "First-year sales up to ₹1.5 crore", line: "The usual choice for a single cafe, counter or dessert shop." },
      { name: "State licence", limit: "Between ₹1.5 crore and ₹50 crore", line: "For a large restaurant or a brand with strong expected sales." },
      { name: "Central licence", limit: "More than ₹50 crore", line: "For big chains and food companies." },
    ],
    note: "Multiply your average bill by daily bills and working days. It's a quick way to test your estimate.",
    cta: { title: "Want us to check your estimate?", sub: "Send your average bill value and expected orders a day. We'll tell you the type it points to.", message: "Hi National Filings, please check which FSSAI type fits my expected sales in Chromepet." },
  },

  changes: {
    title: "2026 FSSAI rules worth knowing before you open",
    lead: "They make life easier after launch, with one thing to remember.",
    items: [
      { topic: "One less yearly task", before: "", now: "There is no renewal application. Your approval stays in force unless it is suspended, cancelled or surrendered." },
      { topic: "Room to grow", before: "", now: "A registration covers sales up to ₹1.5 crore a year, so a busy first year needn't push you into a licence." },
      { topic: "Keep the fee paid", before: "", now: "The fee continues. Paying for several years at the start keeps it off your list." },
    ],
  },

  documentsSection: { title: "Pre-launch FSSAI documents for Chromepet outlets", lead: "Collect these while the interiors are being done." },
  documents: [
    { icon: "UserRound", title: "About the owners", items: ["ID of the owner or each partner", "Photo of the person signing", "Partnership or company papers, if any"], hint: "Decide early who will sign." },
    { icon: "Store", title: "About the outlet", items: ["Signed rent agreement", "A utility bill for the address", "Shop name as it will appear", "Phone number and email"], hint: "Use the same shop name on every paper." },
    { icon: "ChefHat", title: "About the kitchen", items: ["Menu or draft menu", "Layout, for a licence", "Main equipment, for a licence"], hint: "A simple sketch with sizes helps." },
  ],
  documentsNote: { title: "Rent agreement not signed yet?", sub: "Send us the draft. We'll check that the address and names will work for FSSAI before you sign.", message: "Hi National Filings, please look at my draft rent agreement for an outlet in Chromepet." },

  mistakesSection: { title: "What delays FSSAI for new Chromepet outlets", lead: "Most of it happens in the last two weeks before opening." },
  mistakes: [
    { icon: "CalendarClock", title: "Applying in the final week", problem: "The interiors are done, but there is no number for the opening day.", fix: "We ask for your date on the first call and set a filing date from it." },
    { icon: "Type", title: "Brand and legal name mixed up", problem: "The signboard name goes in the place of the owner or firm name.", fix: "We enter each name in the correct field and show you before filing." },
    { icon: "Coffee", title: "Drinks and desserts forgotten", problem: "Only main dishes are listed, though half the sales are shakes and ice cream.", fix: "We go through the whole menu card, including seasonal items." },
    { icon: "Store", title: "Using the franchisor's number", problem: "A franchise outlet opens on the brand's own FSSAI number.", fix: "We apply for your outlet in the name of whoever runs it." },
  ],

  costSection: {
    title: "FSSAI registration cost for a Chromepet cafe or eatery",
    lead: "Add it to your launch budget now, so it isn't a surprise later.",
    cta: { title: "Need a number for your budget sheet?", sub: "Tell us the outlet type and expected sales. We'll send the government fee and our fee in writing.", message: "Hi National Filings, what should I budget for FSSAI registration for my Chromepet eatery?" },
  },
  costs: [
    { icon: "Landmark", label: "FSSAI", title: "Official fee", line: "Follows the type of approval and the number of years you select.", highlight: true },
    { icon: "Headset", label: "Our work", title: "Launch filing support", line: "Menu check, documents, application and replies until there is a decision." },
    { icon: "Layers", label: "Optional", title: "Other registrations", line: "GST, trade licence or a trademark for your brand, quoted separately." },
  ],

  faqTitle: "Opening in Chromepet: FSSAI questions",
  faqs: [
    { q: "When should I contact National Filings before opening in Chromepet?", a: "As soon as you have chosen the place. We can review the address papers and menu early, then file when the agreement is signed. This leaves time for any question from the department." },
    { q: "Can National Filings help with my cafe's brand name too?", a: "Yes. We handle trademark registration as well. It's worth checking the name before you order signboards, cups and menus, since changing them later costs far more." },
    { q: "Will National Filings speak to my business partner directly?", a: "Yes. Give us both numbers and we'll keep you both informed. For approvals on the form, we ask one of you to confirm, so instructions don't conflict." },
    { q: "Do you give a written list of what we need to do?", a: "Yes. After the first call you get a message with the FSSAI type, the documents, both fees and the next step. You can forward it to your partner or your interior team." },
    { q: "Can a Chromepet cafe open while the FSSAI application is pending?", a: "You need the registration or licence in hand before you start selling food. A submitted application isn't an approval, so please plan the opening around the decision." },
    { q: "Does a franchise outlet need its own FSSAI number?", a: "Yes, in general. The approval belongs to the business operating at that address. Your franchisor may give you document formats, but the outlet needs its own number." },
    { q: "What if I change the menu after FSSAI registration?", a: "Small changes within the same type of food usually don't matter. If you add something quite different, such as packed products, the record may need an update. Send us the new items to check." },
    { q: "Do I need FSSAI for a weekend pop-up stall?", a: "Selling food, even for a short time, falls under the food law. Event organisers usually ask for your number too. Tell us the dates and what you'll serve so we can guide you." },
    { q: "Can I use my home address for a cafe's FSSAI?", a: "No, not for the cafe itself. The address on the certificate should be where food is prepared or sold. If you bake at home and sell at the cafe, both places may need cover." },
    { q: "Should my FSSAI number be on the menu card?", a: "The certificate must be displayed at the outlet. Many cafes print the number on menus and bills too, since delivery apps and customers look for it." },
  ],

  related: nearbyAreas("L2-A5"),
  final: { title: "Open your Chromepet outlet with FSSAI in place", sub: "Send your menu and opening date. We'll plan the filing from there.", message: "Hi National Filings, I'd like to plan FSSAI for my new outlet in Chromepet." },
  catalogue: ["FSSAI registration in Chromepet", "Cafe and restaurant FSSAI in Chromepet", "FSSAI State licence in Chromepet", "FSSAI modification in Chromepet"],
};
