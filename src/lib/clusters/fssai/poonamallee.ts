import { heroTrustPoints } from "@/lib/proof";
import { FSSAI_SERVICE, nearbyAreas } from "../shared";
import type { FoodAreaData } from "./types";

/** L2-A9 · FSSAI Registration in Poonamallee. Primary keyword: "fssai registration in poonamallee". Written for wholesalers, storage and transport. */
export const fssaiPoonamalleePage: FoodAreaData = {
  id: "L2-A9",
  service: FSSAI_SERVICE,
  meta: {
    title: "FSSAI Registration in Poonamallee | National Filings",
    description: "FSSAI registration in Poonamallee for food wholesalers, distributors, godowns and transporters. Get the right type for every storage address you use.",
  },
  hero: {
    headline: { line1: "FSSAI Registration", line2Before: "", accent: "in Poonamallee" },
    sub: "Buying, storing or moving food in bulk? We handle FSSAI registration in Poonamallee for wholesalers, distributors and godowns, address by address.",
    badges: heroTrustPoints,
    whatsapp: "Hi National Filings, I'm a food wholesaler or distributor in Poonamallee and need FSSAI.",
  },
  illustration: { icon: "UtensilsCrossed", kicker: "Poonamallee, Chennai", title: "Storage & Supply", line: "Wholesale Foods", stamp: "Cleared", chips: ["Godown added", "Vehicles counted", "Buyer copy sent"], steps: ["Map", "Match", "Papers", "Submit", "Supply"] },
  layouts: { why: "icons", process: "timeline", who: "cards", types: "scale", changes: "compare", documents: "checklist", mistakes: "rows", costs: "list" },

  why: {
    title: "FSSAI for Poonamallee wholesalers, godowns and distributors",
    lead: "Your buyers check papers before they check prices. We keep yours in order.",
    items: [
      { icon: "MapPinned", title: "Every address mapped", line: "Shop, godown and office are listed first, so no storage point is missed." },
      { icon: "Truck", title: "Transport considered", line: "We ask whether you move your own stock or carry goods for others." },
      { icon: "Handshake", title: "Buyer requests answered", line: "Hotels and retailers want copies on file. We help you give the correct one." },
      { icon: "FileCheck2", title: "GST and FSSAI aligned", line: "Additional places of business should tell the same story in both records." },
      { icon: "TrendingUp", title: "Turnover watched", line: "Wholesale sales add up fast. We check your figure against the limits." },
      { icon: "Headset", title: "One contact for all sites", line: "Ask one person about every address, instead of tracking each file yourself." },
    ],
    cta: { title: "Taking a new godown on rent?", sub: "Send us the address before stock moves in. We'll tell you what FSSAI needs for it.", message: "Hi National Filings, I'm renting a food godown near Poonamallee. What does FSSAI require?" },
  },

  process: { title: "How FSSAI filing works for a Poonamallee supplier", lead: "First we map the business. Then the forms are straightforward." },
  steps: [
    { title: "Map your locations", time: "First conversation", sub: "Where you buy, store, sort, sell and dispatch from." },
    { title: "Match type to turnover", time: "Same day", sub: "Wholesale volumes can cross a limit sooner than you'd think, so we check." },
    { title: "Pull the papers together", time: "Your pace", sub: "Much of it is already with your accountant. We can ask them directly if you agree." },
    { title: "Submit each site", time: "1-2 days after papers", sub: "You approve the address and activity for every site before it goes in." },
    { title: "Share with buyers", time: "After each approval", sub: "Keep digital copies ready for hotels, shops and delivery staff." },
  ],
  processNote: "Different sites may be approved on different days, since the department looks at each application separately.",

  who: {
    title: "Food suppliers in Poonamallee covered by FSSAI",
    lead: "You may never cook anything. Handling food for trade is enough.",
    photos: [
      { icon: "Store", title: "Rice, grain and sugar traders", line: "Stock bought and sold by the sack.", image: "https://images.unsplash.com/photo-1783309529161-a1a917bece7e?auto=format&fit=crop&w=1600&q=90", alt: "Man standing among stacked sacks of goods being loaded", credit: "Thilina Alagiyawanna / Unsplash" },
      { icon: "Layers", title: "Onion and potato wholesalers", line: "Supplies to shops, hotels and markets.", image: "https://images.unsplash.com/photo-1789921528219-3f55f87df552?auto=format&fit=crop&w=1600&q=90", alt: "Stacked red mesh bags of onions", credit: "Nandha Kumar / Unsplash" },
      { icon: "Truck", title: "Egg and poultry distributors", line: "Daily rounds to shops and kitchens.", image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=1600&q=90", alt: "Brown eggs in a cardboard tray", credit: "Erol Ahmed / Unsplash" },
      { icon: "Leaf", title: "Vegetable suppliers", line: "Sorted, packed and sent to regular buyers.", image: "https://images.unsplash.com/photo-1518843875459-f738682238a6?auto=format&fit=crop&w=1600&q=90", alt: "Assorted fresh vegetables on a dark surface", credit: "Sharon Pittaway / Unsplash" },
    ],
    also: "Cold rooms, frozen food dealers, soft drink and water distributors, oil dealers, importers' local agents and food logistics firms belong here too.",
  },

  types: {
    title: "FSSAI limits for Poonamallee wholesale turnover",
    lead: "Margins may be thin, but the limit looks at sales value.",
    items: [
      { name: "Registration", limit: "Sales value within ₹1.5 crore", line: "For small traders, local distributors and single-godown businesses." },
      { name: "State licence", limit: "Above ₹1.5 crore, within ₹50 crore", line: "Many established wholesalers land here. Allow time for the extra documents." },
      { name: "Central licence", limit: "Sales value past ₹50 crore", line: "For large distribution networks. Importers follow separate rules." },
    ],
    note: "₹1.5 crore a year is roughly ₹41,000 of sales a day. For a wholesaler, that isn't much, so check your books before choosing.",
    cta: { title: "High sales, small margin?", sub: "Share your yearly sales from GST returns. We'll confirm whether you need a State licence.", message: "Hi National Filings, please check my wholesale turnover for FSSAI. I'm based in Poonamallee." },
  },

  changes: {
    title: "FSSAI in 2026: before and after for food traders",
    lead: "Check these against the certificate in your file.",
    items: [
      { topic: "Certificate dates", before: "Valid till a printed date", now: "Valid until suspended, cancelled or surrendered" },
      { topic: "State licence range", before: "From ₹12 lakh, up to ₹20 crore for most traders", now: "Above ₹1.5 crore, up to ₹50 crore" },
      { topic: "FSSAI number", before: "Could change with a new application", now: "Stays the same when you shift to the new limits" },
    ],
  },

  documentsSection: { title: "FSSAI documents for a Poonamallee godown or trade", lead: "Grouped the way we'll ask for them." },
  documents: [
    { icon: "Briefcase", title: "Business papers", items: ["Owner or partners' ID and photo", "GST certificate", "Firm or company papers", "Yearly sales figure"], hint: "Your accountant can send these to us directly." },
    { icon: "Building2", title: "For each address", items: ["Rent agreement or ownership proof", "Utility bill", "Size and storage layout, for a licence"], hint: "Send one set per godown." },
    { icon: "Truck", title: "Stock and transport", items: ["Types of food handled", "Storage temperature, if chilled", "Vehicle details, if you carry food"], hint: "Skip what doesn't apply to you." },
  ],
  documentsNote: { title: "Godown shared with another trader?", sub: "Tell us how the space is divided. We'll explain how each of you should apply.", message: "Hi National Filings, I share a food godown in Poonamallee with another trader. How should I apply for FSSAI?" },

  mistakesSection: { title: "FSSAI gaps that trouble food distributors", lead: "Often found by a buyer's audit team before anyone else." },
  mistakes: [
    { icon: "MapPinned", title: "Only the shop is covered", problem: "Stock sits in a godown that isn't on any FSSAI record.", fix: "We list all storage points and file for those that need it." },
    { icon: "Calculator", title: "Profit reported as turnover", problem: "The form shows the margin, so the wrong type is chosen.", fix: "We use total sales from your books or GST returns." },
    { icon: "SearchX", title: "Buying from unregistered sellers", problem: "Suppliers have no FSSAI number, and the buyer objects.", fix: "We suggest collecting each supplier's number and checking it on FoSCoS." },
    { icon: "Shuffle", title: "Trader shown as retailer", problem: "You supply shops in bulk, but the record says retail only.", fix: "We select the business activity that matches your real trade." },
  ],

  costSection: {
    title: "FSSAI charges for Poonamallee wholesalers and storage units",
    lead: "The number of addresses affects the total more than anything else.",
    cta: { title: "Send your list of addresses", sub: "We'll reply with the type and cost for each, so you can plan them together.", message: "Hi National Filings, please quote for FSSAI for my shop and godown in Poonamallee." },
  },
  costs: [
    { icon: "Landmark", label: "Payable on FoSCoS", title: "Fee for each site", line: "Based on the type for that address and the years selected." },
    { icon: "Headset", label: "Payable to us", title: "Filing and coordination", line: "Covers location mapping, papers, forms and department queries." },
    { icon: "RefreshCw", label: "When it happens", title: "Adding or closing a godown", line: "Quoted at that time, once we know what has changed." },
  ],

  faqTitle: "Poonamallee food suppliers: common questions",
  faqs: [
    { q: "Can National Filings work with my accountant on FSSAI?", a: "Yes. With your approval, we can collect the GST certificate, firm papers and sales figure from your accountant. You still approve the final form yourself." },
    { q: "Can National Filings check if my supplier's FSSAI number is real?", a: "We can show you how to look up a number on FoSCoS and what to compare, such as name, address and status. Doing this once for each supplier saves trouble later." },
    { q: "Do you file FSSAI for transporters in Poonamallee?", a: "Yes. Tell us how many vehicles you use, what food they carry and whether the goods are yours or a customer's. The application depends on those three points." },
    { q: "Will National Filings manage FSSAI for several godowns?", a: "Yes. We keep a simple list of each address, its number and when its fee is due, and we contact you ahead of the dates." },
    { q: "I rent out cold storage space in Poonamallee. Do I need FSSAI?", a: "Yes. Storing food for others is a food business, even when none of the stock is yours. The traders who keep goods with you need their own numbers for their trade." },
    { q: "Is FSSAI turnover counted on sales or profit?", a: "On sales. If you sell goods worth ₹2 crore and keep ₹8 lakh as margin, your turnover is ₹2 crore, and a registration would not be enough." },
    { q: "Do farmers selling their own produce in bulk need FSSAI?", a: "Farmers selling raw produce from their own land are generally outside the food business rules. Once you buy from others to resell, or process the produce, you are trading and need cover." },
    { q: "I'm a commission agent and never hold stock. Is FSSAI needed?", a: "It may still be. Agents and brokers can fall within the food chain depending on their role. Explain how your deals and payments work, and we'll check what applies." },
    { q: "Can I store food and non-food goods in the same place?", a: "Keep them clearly apart. Food should be off the floor, protected from pests and away from chemicals, fuel or strong smells. An officer is likely to look at this during a visit." },
    { q: "My buyer wants FSSAI details on my invoice. Where do I add them?", a: "Print your 14-digit number near your business name and GST number. Ask your billing software provider to add it to the template so that every bill carries it." },
  ],

  related: nearbyAreas("L2-A9"),
  final: { title: "Get every Poonamallee storage address covered", sub: "Send your shop and godown locations. We'll tell you what each one needs.", message: "Hi National Filings, here are my food storage addresses in Poonamallee. Please check FSSAI for each." },
  catalogue: ["FSSAI registration in Poonamallee", "Food godown FSSAI in Poonamallee", "Wholesaler and distributor FSSAI in Poonamallee", "FSSAI State licence in Poonamallee"],
};
