import { heroTrustPoints } from "@/lib/proof";
import { FSSAI_SERVICE, nearbyAreas } from "../shared";
import type { FoodAreaData } from "./types";

/** L2-A7 · FSSAI Registration in Porur. Primary keyword: "fssai registration in porur". Written for food brands that sell online. */
export const fssaiPorurPage: FoodAreaData = {
  id: "L2-A7",
  service: FSSAI_SERVICE,
  meta: {
    title: "FSSAI Registration in Porur, Chennai | National Filings",
    description: "Selling food online? Get FSSAI registration in Porur for healthy meal brands, delivery kitchens and packed food sold on apps, websites and Instagram.",
  },
  hero: {
    headline: { line1: "FSSAI Registration", line2Before: "", accent: "in Porur" },
    sub: "Selling through apps, a website or Instagram? We get your FSSAI registration in Porur filed, and check the details that online platforms ask for.",
    badges: heroTrustPoints,
    whatsapp: "Hi National Filings, I sell food online from Porur and need FSSAI registration.",
  },
  illustration: { icon: "UtensilsCrossed", kicker: "Porur, Chennai", title: "Online Food Brand", line: "Ready to List", stamp: "Verified", chips: ["Brand name added", "Label reviewed", "Listing details ready"], steps: ["Brand", "Products", "Papers", "File", "List"] },
  layouts: { why: "icons", process: "cards", who: "cards", types: "scale", changes: "notes", documents: "cards", mistakes: "cards", costs: "list" },

  why: {
    title: "FSSAI support for Porur brands that sell online",
    lead: "Your customers never see your kitchen. Your FSSAI number is the proof they do see.",
    items: [
      { icon: "Laptop", title: "Fully remote", line: "Share files by email or WhatsApp and approve the form from your phone." },
      { icon: "ShoppingCart", title: "Platform details matched", line: "Business name and address are kept the same as on your seller account." },
      { icon: "Package", title: "Label check included", line: "We look for the FSSAI logo, number and basic details on your pack design." },
      { icon: "ReceiptIndianRupee", title: "GST looked at together", line: "Online sales often bring GST questions. We answer both at once." },
      { icon: "BadgeCheck", title: "Brand protection too", line: "We can file a trademark for the name you're building online." },
      { icon: "MessageCircle", title: "Replies in writing", line: "Advice comes as a message you can save and refer to later." },
    ],
    cta: { title: "Listing stuck on the FSSAI step?", sub: "Send a screenshot of what the platform is asking for. We'll tell you what's missing.", message: "Hi National Filings, my food listing is stuck at the FSSAI step. My kitchen is in Porur." },
  },

  process: { title: "From Porur kitchen to online listing", lead: "Five steps, all of them on your phone or laptop." },
  steps: [
    { title: "Show us your brand", time: "10 minutes", sub: "Share your page, product list and where the food is made or packed." },
    { title: "Pick the FSSAI type", time: "Same day", sub: "We look at yearly sales across every channel, not just one app." },
    { title: "Upload the papers", time: "When it suits you", sub: "Clear scans or photos are fine. We rename and arrange them for filing." },
    { title: "Approve on screen", time: "1-2 days after papers", sub: "Check the brand, address and products. We then apply through FoSCoS." },
    { title: "Add it to your store", time: "Once issued", sub: "Update apps, website, labels and social profiles with your number." },
  ],
  processNote: "Platforms run their own checks after you add the number. Their timing is separate from FSSAI's.",

  who: {
    title: "Online food sellers in Porur who need FSSAI",
    lead: "No shopfront doesn't mean no registration.",
    photos: [
      { icon: "Leaf", title: "Salad and healthy meal brands", line: "Fresh bowls made to order.", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1600&q=90", alt: "Bowl with salmon, egg, corn and fresh vegetables", credit: "Anh Nguyen / Unsplash" },
      { icon: "Package", title: "Meal box subscriptions", line: "Weekly plans delivered to homes and offices.", image: "https://images.unsplash.com/photo-1543352632-5a4b24e4d2a6?auto=format&fit=crop&w=1600&q=90", alt: "Three glass containers with prepared meals", credit: "Ella Olsson / Unsplash" },
      { icon: "Gem", title: "Honey and natural products", line: "Bottled and sold under your own label.", image: "https://images.unsplash.com/photo-1587049352851-8d4e89133924?auto=format&fit=crop&w=1600&q=90", alt: "Glass jar of honey with a wooden dipper", credit: "Art Rachen / Unsplash" },
      { icon: "ShoppingBag", title: "Nuts, seeds and snack packs", line: "Bought in bulk, repacked and shipped.", image: "https://images.unsplash.com/photo-1600189020840-e9918c25269d?auto=format&fit=crop&w=1600&q=90", alt: "Mixed nuts in close-up", credit: "Raspopova Marina / Unsplash" },
    ],
    also: "Delivery-only kitchens, cold-pressed juice sellers, baby food makers, tea and coffee brands, gift hampers and resellers are covered too.",
  },

  types: {
    title: "Online sales and FSSAI limits for Porur sellers",
    lead: "Add your apps, website, Instagram and offline orders into one yearly figure.",
    items: [
      { name: "Registration", limit: "Up to ₹1.5 crore across channels", line: "Where most new online brands and home sellers fit." },
      { name: "State licence", limit: "₹1.5 crore to ₹50 crore across channels", line: "For brands with steady orders on several platforms." },
      { name: "Central licence", limit: "Above ₹50 crore across channels", line: "For large national brands." },
    ],
    note: "Use order value before platform commission. What the app pays into your bank is lower than your actual sales. Importing food follows separate rules, so ask us first.",
    cta: { title: "Selling on more than one app?", sub: "Send the monthly sales report from each. We'll total them and confirm the type.", message: "Hi National Filings, I sell on several platforms from Porur. Which FSSAI type do I need?" },
  },

  changes: {
    title: "How the 2026 FSSAI rules affect online sellers",
    lead: "Good news for small brands, with a couple of things to keep updated.",
    items: [
      { topic: "No expiry on your listing", before: "", now: "Because approvals no longer run out, you won't have to upload a renewed certificate every few years." },
      { topic: "Longer time on registration", before: "", now: "Small brands can stay with a registration until yearly sales cross ₹1.5 crore." },
      { topic: "An unpaid fee can stop sales", before: "", now: "A missed fee can lead to suspension, and a suspended number can put your listings at risk." },
    ],
  },

  documentsSection: { title: "FSSAI papers for online food sellers in Porur", lead: "Two sets: one for you, one for your product." },
  documents: [
    { icon: "IdCard", title: "You and your place", items: ["Photo ID and photograph", "Proof of the kitchen or packing address", "GST certificate, if registered", "Firm papers, if not a sole owner"], hint: "Selling from an apartment? Use the address where you cook or pack." },
    { icon: "Package", title: "Your products", items: ["Product list with short descriptions", "Label design, if packed", "Supplier details, if you repack", "Website or page link"], hint: "We ask for these to choose the right category and activity." },
  ],
  documentsNote: { title: "Label design still a draft?", sub: "Good. Send it before printing and we'll point out what's missing.", message: "Hi National Filings, please check my food label. I sell online from Porur." },

  mistakesSection: { title: "Why online food listings get rejected over FSSAI", lead: "Usually a mismatch, not a missing paper." },
  mistakes: [
    { icon: "Shuffle", title: "Different names everywhere", problem: "The app shows a brand, the bank shows a person and FSSAI shows something else.", fix: "We help you decide which name goes where and keep it the same." },
    { icon: "Package", title: "Repacking not declared", problem: "You buy in bulk and repack, but the form says you only sell.", fix: "We add repacking as an activity if that's what you do." },
    { icon: "Leaf", title: "Health claims on the pack", problem: "Words like “cures” or “organic” are used without support.", fix: "We flag risky wording so you can change it before printing." },
    { icon: "MapPinned", title: "Pick-up point registered instead", problem: "The address is a friend's shop, not where food is made.", fix: "We register the place where the food is actually prepared or packed." },
  ],

  costSection: {
    title: "FSSAI cost for selling food online from Porur",
    lead: "Less than a reprint of wrong labels. Here's what goes into it.",
    cta: { title: "Get your costs by message", sub: "Tell us your products and rough monthly sales. We'll reply with a written breakup.", message: "Hi National Filings, please send FSSAI charges for an online food brand in Porur." },
  },
  costs: [
    { icon: "Landmark", label: "FSSAI portal", title: "Registration or licence fee", line: "Charged by type and year. Paying for more years at once is allowed." },
    { icon: "Laptop", label: "Our charge", title: "Online filing service", line: "Advice, form, uploads and replies to department questions." },
    { icon: "SearchCheck", label: "If required", title: "Product testing", line: "Some packed foods need lab reports for labels or buyers. Labs bill you directly." },
    { icon: "ShieldCheck", label: "Separate quote", title: "Trademark for your brand", line: "Not part of FSSAI, but useful once your name starts to be noticed." },
  ],

  faqTitle: "Selling food online from Porur: your questions",
  faqs: [
    { q: "Can National Filings complete my FSSAI without meeting me?", a: "Yes. Everything can be done by phone, WhatsApp and email. You approve the final form in writing before it is submitted, and the certificate is sent to you digitally." },
    { q: "Will National Filings upload the FSSAI number to my seller account?", a: "Your seller login should stay with you. We tell you which details to enter and check that they match your certificate. If the platform rejects it, send us the message and we'll look into it." },
    { q: "Can you check my food label before I print it?", a: "Yes. We check that key details such as the FSSAI logo and number, ingredients, net quantity, dates, address and veg or non-veg mark are present. Claims that need lab proof should be confirmed with a lab." },
    { q: "Do you help Porur sellers with GST for online food sales?", a: "Yes. Platform sales have their own GST rules, and they differ between cooked food and packed products. We look at how you sell and explain what applies." },
    { q: "Do I need FSSAI to sell food on Instagram from Porur?", a: "Yes. The platform makes no difference. If you take orders and payment for food, you are running a food business and need a registration at least." },
    { q: "Can I run two food brands under one FSSAI number?", a: "Often yes, when the same business makes both at the same address. The products of both brands should be covered in the record. Two separate businesses need separate numbers." },
    { q: "I only resell packed food online. Do I need FSSAI?", a: "Yes. Traders, resellers and repackers are part of the food chain. The label will show the maker's number, but you need your own for the business you run." },
    { q: "Can I ship food to other states with an FSSAI registration?", a: "Customers in other states can buy from you. If you open a kitchen, office or godown in another state, that changes things, so check with us before expanding." },
    { q: "Do protein powders and supplements follow the same FSSAI process?", a: "Not entirely. Health supplements have their own product rules and labels, and extra papers may be needed. Tell us the ingredients before you make or import anything." },
    { q: "My app says the FSSAI name doesn't match. What should I do?", a: "Compare the business name and address on the certificate with your account. If the certificate is wrong, it needs a modification. If the account is wrong, edit it there. We can tell you which one to change." },
  ],

  related: nearbyAreas("L2-A7"),
  final: { title: "Take your Porur food brand online with FSSAI", sub: "Send us your page or product list. We'll tell you what to file.", message: "Hi National Filings, here is my food brand from Porur. Please help with FSSAI." },
  catalogue: ["FSSAI registration in Porur", "Online food seller FSSAI in Porur", "Cloud kitchen FSSAI in Porur", "FSSAI State licence in Porur"],
};
