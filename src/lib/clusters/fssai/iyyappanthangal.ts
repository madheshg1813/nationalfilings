import { heroTrustPoints } from "@/lib/proof";
import { FSSAI_SERVICE, nearbyAreas } from "../shared";
import type { FoodAreaData } from "./types";

/** L2-A11 · FSSAI Registration in Iyyappanthangal. Primary keyword: "fssai registration in iyyappanthangal". Written for second outlets and shifting premises. */
export const fssaiIyyappanthangalPage: FoodAreaData = {
  id: "L2-A11",
  service: FSSAI_SERVICE,
  meta: {
    title: "FSSAI Registration in Iyyappanthangal | National Filings",
    description: "Adding a branch or shifting your kitchen? We handle FSSAI registration in Iyyappanthangal for hotels, bakeries and tea shops, plus address changes.",
  },
  hero: {
    headline: { line1: "FSSAI Registration", line2Before: "", accent: "in Iyyappanthangal" },
    sub: "Opening a branch, shifting your shop or starting fresh? We sort out FSSAI registration in Iyyappanthangal so each outlet has the right number.",
    badges: heroTrustPoints,
    whatsapp: "Hi National Filings, I need FSSAI registration for my outlet in Iyyappanthangal.",
  },
  illustration: { icon: "UtensilsCrossed", kicker: "Iyyappanthangal, Chennai", title: "New Outlet", line: "Branch Kitchen", stamp: "Added", chips: ["Old address checked", "New outlet filed", "Both numbers saved"], steps: ["Compare", "Choose", "Papers", "File", "Shift"] },
  layouts: { why: "icons", process: "cards", who: "cards", types: "table", changes: "compare", documents: "cards", mistakes: "rows", costs: "cards" },

  why: {
    title: "One team for every outlet you run in Iyyappanthangal",
    lead: "A second shop shouldn't mean starting your paperwork from zero.",
    items: [
      { icon: "Layers", title: "Papers used again", line: "ID and firm documents from your first outlet are reused where they're still valid." },
      { icon: "ArrowLeftRight", title: "Shifting made clear", line: "We tell you what to update, in which order, when you change premises." },
      { icon: "KeyRound", title: "Logins kept in order", line: "We help you recover and organise FoSCoS access for all your outlets." },
      { icon: "Gauge", title: "Limits checked together", line: "Growth across outlets can affect the type you need, so we look at the whole picture." },
      { icon: "Users", title: "Managers included", line: "Your outlet manager can send papers while you approve the final form." },
      { icon: "Eye", title: "A clear outlet list", line: "You get each address, number and fee date in one simple message." },
    ],
    cta: { title: "Shifting your shop this month?", sub: "Tell us the old and new address. We'll explain what to do before you move the stove.", message: "Hi National Filings, I'm shifting my food shop to Iyyappanthangal. What should I do about FSSAI?" },
  },

  process: { title: "Adding or shifting an outlet in Iyyappanthangal", lead: "A new number or an address change: the first two steps settle it." },
  steps: [
    { title: "Compare old and new", time: "One call", sub: "Tell us what you run today and what's planned at the new address." },
    { title: "Choose the filing", time: "Same day", sub: "Fresh registration for a branch, or a modification if you're moving." },
    { title: "Send new address proof", time: "Once signed", sub: "Rent agreement and a bill for the new place. We reuse the rest if we can." },
    { title: "Approve and submit", time: "1-2 days after papers", sub: "You confirm both addresses are written correctly before we file." },
    { title: "Start at the new place", time: "After approval", sub: "Put up the certificate and change your address on apps, bills and maps." },
  ],
  processNote: "Until a change is approved, your record still shows the old details. Plan the move with that in mind.",

  who: {
    title: "Iyyappanthangal eateries and bakeries FSSAI applies to",
    lead: "First shop, second shop or a shifted one, each needs to be on record.",
    photos: [
      { icon: "Store", title: "Bakery branches", line: "Baked on site or sent from a main unit.", image: "https://images.unsplash.com/photo-1568254183919-78a4f43a2877?auto=format&fit=crop&w=1600&q=90", alt: "Bread and pastries in a bakery display case", credit: "Yeh Xintong / Unsplash" },
      { icon: "Coffee", title: "Tea and snack shops", line: "Tea, samosa, bajji and biscuits.", image: "https://images.unsplash.com/photo-1732519970445-8f2d6998961f?auto=format&fit=crop&w=1600&q=90", alt: "Samosas in a paper-lined bowl beside a glass of tea", credit: "prajakta bagade / Unsplash" },
      { icon: "Soup", title: "Non-veg hotels", line: "Fry, gravy and parotta counters.", image: "https://images.unsplash.com/photo-1626484306044-e52bda19dab9?auto=format&fit=crop&w=1600&q=90", alt: "Spicy fry in a steel kadai with curry leaves", credit: "aboodi vesakaran / Unsplash" },
      { icon: "UtensilsCrossed", title: "North Indian restaurants", line: "Rotis, curries and full plate meals.", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1600&q=90", alt: "Compartment plate with dal, chickpea curry and paratha", credit: "Gayatri Malhotra / Unsplash" },
    ],
    also: "Shawarma counters, soup stalls, juice bars, mess halls, sweet shop branches, central kitchens and takeaway windows need the same attention.",
  },

  types: {
    title: "Which FSSAI type fits your Iyyappanthangal outlet?",
    lead: "Bring the sales of each outlet when you ask. We'll check them one by one and together.",
    items: [
      { name: "Registration", limit: "₹1.5 crore a year or less", line: "Suits a typical tea shop, bakery counter or small hotel." },
      { name: "State licence", limit: "Over ₹1.5 crore to ₹50 crore a year", line: "For high-volume restaurants and central kitchens that feed several outlets." },
      { name: "Central licence", limit: "Over ₹50 crore a year", line: "For large restaurant groups." },
    ],
    note: "Planning a central kitchen? It's a separate premises from your outlets, so include it from the start.",
    cta: { title: "Two outlets and unsure how to count?", sub: "Tell us the monthly sales at each. We'll explain which type each one needs.", message: "Hi National Filings, I have more than one outlet, including Iyyappanthangal. Which FSSAI type applies?" },
  },

  changes: {
    title: "What multi-outlet owners should update for 2026",
    lead: "Compare each certificate you hold with this list.",
    items: [
      { topic: "Tracking dates", before: "A different renewal date for each outlet", now: "No renewals. Only each outlet's fee needs tracking" },
      { topic: "Small branches", before: "State licence once sales crossed ₹12 lakh", now: "Registration is enough up to ₹1.5 crore" },
      { topic: "Changing type", before: "Meant a new application", now: "Shift to the new limits by self-declaration, keeping the number" },
    ],
  },

  documentsSection: { title: "Papers for an Iyyappanthangal branch or address change", lead: "Choose the card that fits. You won't need both." },
  documents: [
    { icon: "Store", title: "Opening a branch", items: ["Rent or ownership proof of the new outlet", "Owner's ID and photo", "Certificate of your first outlet", "Menu for the new outlet"], hint: "Different menu from the main shop? Tell us what changes." },
    { icon: "ArrowLeftRight", title: "Shifting an outlet", items: ["Your present FSSAI certificate", "Proof of the new address", "Date you plan to move", "FoSCoS login or registered mobile number"], hint: "Don't surrender the old number before speaking to us." },
  ],
  documentsNote: { title: "Registered mobile number no longer in use?", sub: "That's common with older registrations. Send us the certificate and we'll guide you on updating it.", message: "Hi National Filings, I lost access to the mobile number on my FSSAI. My outlet is in Iyyappanthangal." },

  mistakesSection: { title: "Branch and shifting mistakes in FSSAI records", lead: "Small oversights that surface during a check or an app review." },
  mistakes: [
    { icon: "Shuffle", title: "Same certificate framed in both shops", problem: "A photocopy from the first outlet hangs in the second.", fix: "We get the second outlet its own number." },
    { icon: "ArrowLeftRight", title: "Moved, but never told FSSAI", problem: "The shop is in a new street and the certificate shows the old one.", fix: "We file the address change with proof of the new place." },
    { icon: "ChefHat", title: "Central kitchen left out", problem: "Outlets are registered, but the kitchen that supplies them isn't.", fix: "We add the kitchen as its own premises." },
    { icon: "Wallet", title: "One outlet's fee missed", problem: "You paid for the main shop and forgot the branch.", fix: "We keep a fee date for every outlet and message you before each." },
  ],

  costSection: {
    title: "FSSAI charges for an Iyyappanthangal outlet",
    lead: "A new branch and an address change are priced differently.",
    cta: { title: "Tell us: branch or shifting?", sub: "Send the two addresses. We'll reply with the right filing and what it costs.", message: "Hi National Filings, please quote for FSSAI for a branch or address change in Iyyappanthangal." },
  },
  costs: [
    { icon: "Landmark", label: "FSSAI fee", title: "For a new branch", line: "Paid like a first registration or licence, for as many years as you pick.", highlight: true },
    { icon: "ArrowLeftRight", label: "Confirmed first", title: "For an address change", line: "We check the current government charge for a modification before you decide." },
    { icon: "Headset", label: "Our fee", title: "For our work", line: "Quoted per filing. Doing two outlets together saves repeated paperwork." },
  ],

  faqTitle: "Branches and shifting: Iyyappanthangal FAQs",
  faqs: [
    { q: "Can National Filings keep track of FSSAI for all my outlets?", a: "Yes. We maintain a list of your outlets with their numbers and paid-up dates and remind you before each fee is due. Tell us when you open or close one." },
    { q: "Can my outlet manager deal with National Filings?", a: "Yes. A manager can share papers and answer questions. For changes to the record and the final submission, we take the confirmation from the owner or authorised person." },
    { q: "Will National Filings recover my old FoSCoS login?", a: "We guide you through it. Access usually depends on the mobile number or email in the record, so if those have changed, that is updated first." },
    { q: "Can National Filings file for outlets outside Iyyappanthangal?", a: "Yes. The application is online, so we can file for outlets in other parts of Chennai and Tamil Nadu. Send us the full address of each." },
    { q: "Can my Iyyappanthangal branch open on the main shop's FSSAI for a few weeks?", a: "No. The new place has to be covered before it starts selling. Apply as soon as the rent agreement is signed, so the branch isn't left waiting." },
    { q: "How do I change the address on my FSSAI registration?", a: "You apply for a modification on FoSCoS with proof of the new address. In some cases a fresh application is the better route. We check which one suits your move before filing." },
    { q: "Can I run both shops while I'm shifting?", a: "If food is made or sold at both addresses, both need to be covered during that time. Tell us how long the overlap will be so we can plan it properly." },
    { q: "Does a takeaway window without a kitchen need FSSAI?", a: "Yes. Selling food is enough, even when it is cooked elsewhere. The place where it is cooked needs its own cover too." },
    { q: "What happens to my FSSAI number when I close one outlet?", a: "Surrender that outlet's number on FoSCoS. The other outlets aren't affected. Leaving it active means the record still shows you running food business there." },
    { q: "Does a change of shop name need an FSSAI update?", a: "Yes, the certificate should show the name you trade under. If only the signboard changes and the owner is the same, it's usually a modification." },
  ],

  related: nearbyAreas("L2-A11"),
  final: { title: "Set up your Iyyappanthangal outlet with its own number", sub: "Branch, shift or first shop: tell us which and we'll plan the filing.", message: "Hi National Filings, I'd like FSSAI for an outlet in Iyyappanthangal." },
  catalogue: ["FSSAI registration in Iyyappanthangal", "FSSAI for a new branch in Iyyappanthangal", "FSSAI address change in Iyyappanthangal", "FSSAI State licence in Iyyappanthangal"],
};
