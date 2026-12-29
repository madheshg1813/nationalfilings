import { heroTrustPoints } from "@/lib/proof";
import { FSSAI_SERVICE, nearbyAreas } from "../shared";
import type { FoodAreaData } from "./types";

/** L2-A12 · FSSAI Registration in Sriperumbudur. Primary keyword: "fssai registration in sriperumbudur". Written for manufacturing and processing units. */
export const fssaiSriperumbudurPage: FoodAreaData = {
  id: "L2-A12",
  service: FSSAI_SERVICE,
  meta: {
    title: "FSSAI Registration in Sriperumbudur | National Filings",
    description: "FSSAI registration in Sriperumbudur for food factories, processing units and industrial canteens. Help with licence type, layout, plans and filing.",
  },
  hero: {
    headline: { line1: "FSSAI Registration", line2Before: "", accent: "in Sriperumbudur" },
    sub: "Setting up a food unit or feeding a factory workforce? We prepare and file FSSAI registration in Sriperumbudur, including the technical papers a licence needs.",
    badges: heroTrustPoints,
    whatsapp: "Hi National Filings, I'm setting up a food unit in Sriperumbudur and need FSSAI.",
  },
  illustration: { icon: "UtensilsCrossed", kicker: "Sriperumbudur", title: "Food Unit Licence", line: "Production Site", stamp: "Licensed", chips: ["Layout prepared", "Capacity recorded", "Safety plan added"], steps: ["Unit", "Capacity", "Dossier", "Submit", "Produce"] },
  layouts: { why: "panel", process: "timeline", who: "tiles", types: "scale", changes: "notes", documents: "checklist", mistakes: "cards", costs: "list" },

  why: {
    title: "FSSAI support for food units in Sriperumbudur",
    lead: "A production unit has more to prove than a shop. We build the file with you.",
    items: [
      { icon: "Factory", title: "Unit papers prepared", line: "We check your layout and put the equipment list, capacity and process flow in order." },
      { icon: "ClipboardCheck", title: "Readiness check", line: "We go through a checklist with you before filing, so gaps are found early." },
      { icon: "FileSignature", title: "Queries drafted for you", line: "When the officer raises a point, we draft the reply and you approve it." },
      { icon: "Building2", title: "Company work under one roof", line: "Incorporation, GST, PF and ESI, trademark and FSSAI from the same office." },
    ],
    cta: { title: "Still choosing a plot or shed?", sub: "Talk to us before you sign. Water, drainage and layout can decide how smoothly a licence goes.", message: "Hi National Filings, I'm looking at a shed in Sriperumbudur for a food unit. What should I check for FSSAI?" },
    chat: ["We're starting a food unit in Sriperumbudur. What's first?", "What will you make, and how much a day?", "Machine list and shed plan", "Thanks. We'll check the plan and help with the process flow.", "Send it across"],
  },

  process: { title: "FSSAI process for a Sriperumbudur production unit", lead: "Paper first, machines next, production last." },
  steps: [
    { title: "Study the unit", time: "First meeting or call", sub: "Products, raw materials, machines, water source and expected output." },
    { title: "Settle the type", time: "1 day", sub: "Projected sales decide it in most cases. We note the reason in writing." },
    { title: "Build the file", time: "Depends on your drawings", sub: "Layout, equipment, process flow, safety plan and water report." },
    { title: "Submit on FoSCoS", time: "1-2 days after the file is complete", sub: "The authorised person approves the application, then we submit it." },
    { title: "Handle review and visit", time: "As scheduled by the officer", sub: "We prepare you for the inspection and draft replies to any remarks." },
  ],
  processNote: "Units take longer than shops because the premises may be inspected. Don't commit to a supply date until approval is in hand.",

  who: {
    title: "Sriperumbudur food units and canteens that need FSSAI",
    lead: "Making, processing, packing or serving at scale, each activity is listed on the licence.",
    photos: [
      { icon: "Factory", title: "Sorting and processing units", line: "Cleaning, grading, cutting or freezing.", image: "https://images.unsplash.com/photo-1652211955967-99c892925469?auto=format&fit=crop&w=1600&q=90", alt: "Workers standing at sorting lines in a processing plant", credit: "Arno Senoner / Unsplash" },
      { icon: "Package", title: "Ready meal and packing lines", line: "Portioned, sealed and dispatched.", image: "https://images.unsplash.com/photo-1762330018258-2cf9b8f80618?auto=format&fit=crop&w=1600&q=90", alt: "Gloved worker filling food trays on a conveyor line", credit: "Holzke Menü / Unsplash" },
      { icon: "Coffee", title: "Drinks and bottling units", line: "Juices, soft drinks and packaged water.", image: "https://images.unsplash.com/photo-1780145180040-0beda1df60e6?auto=format&fit=crop&w=1600&q=90", alt: "Green bottles moving along a factory conveyor belt", credit: "Seyed Amir Mohammad Tabatabaee / Unsplash" },
      { icon: "Store", title: "Bread and biscuit makers", line: "Baked in volume for shops and brands.", image: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=1600&q=90", alt: "Assorted loaves and rolls in a wicker basket", credit: "mohamed hassouna / Unsplash" },
    ],
    also: "Factory canteen contractors, contract manufacturers, rice and dal mills, oil units, masala plants, dairy units, cold stores and food exporters are covered as well.",
  },

  types: {
    title: "Licence planning for a Sriperumbudur food unit",
    lead: "Use projected sales for the first full year of production.",
    items: [
      { name: "Registration", limit: "Projected sales up to ₹1.5 crore", line: "Possible for a small unit in its early phase." },
      { name: "State licence", limit: "₹1.5 crore up to ₹50 crore", line: "The usual level for small and mid-sized factories." },
      { name: "Central licence", limit: "Above ₹50 crore", line: "For large plants and national brands." },
    ],
    note: "Turnover is the main test, but some activities, such as importing food, have their own rules. Tell us everything the unit will do.",
    cta: { title: "Have a project report ready?", sub: "Send the page with projected sales and capacity. We'll confirm the type from it.", message: "Hi National Filings, please review my project figures for a food unit in Sriperumbudur and suggest the FSSAI type." },
  },

  changes: {
    title: "2026 FSSAI changes that matter to manufacturers",
    lead: "Update your compliance calendar with these.",
    items: [
      { topic: "Licences run on", before: "", now: "A licence has no expiry date now. Suspension, cancellation or surrender is what ends it." },
      { topic: "Limits have been redrawn", before: "", now: "A unit selling up to ₹50 crore a year now stays with the State. Check whether your present licence still matches." },
      { topic: "Risk decides visits", before: "", now: "Inspections are planned by the risk of the food and your past record, so keep test reports and cleaning logs current." },
    ],
  },

  documentsSection: { title: "FSSAI file for a Sriperumbudur food unit", lead: "Three folders. We review each before anything is uploaded." },
  documents: [
    { icon: "Briefcase", title: "Company folder", items: ["Incorporation or partnership papers", "List of directors or partners", "Authorisation for the signatory", "GST certificate"], hint: "New company? We can register it first." },
    { icon: "Building2", title: "Premises folder", items: ["Lease or ownership papers", "Layout with dimensions", "Water test report", "Photos of the production area"], hint: "Show the flow from raw material to dispatch." },
    { icon: "Factory", title: "Production folder", items: ["Products and food categories", "Machines with capacity", "Process flow for each product", "Food safety management plan"], hint: "We help you write the process flow." },
  ],
  documentsNote: { title: "No layout drawing yet?", sub: "Send rough sizes and a few photos of the shed. We'll tell you what the drawing must show.", message: "Hi National Filings, I need help with the layout for an FSSAI licence in Sriperumbudur." },

  mistakesSection: { title: "Why food unit applications come back with remarks", lead: "Each remark means another round. These are avoidable." },
  mistakes: [
    { icon: "Layers", title: "Layout without a clear flow", problem: "Raw and finished food cross paths on the drawing.", fix: "We review the movement of materials and people before you finalise it." },
    { icon: "Gauge", title: "Capacity that doesn't add up", problem: "Declared output is higher than the listed machines can produce.", fix: "We compare capacity, machines and working hours." },
    { icon: "SearchCheck", title: "An old or unsuitable water report", problem: "The test is outdated or doesn't cover what is asked.", fix: "We tell you what the report should show before you book the lab." },
    { icon: "ListTree", title: "Products added after approval", problem: "A new line starts running before it is on the licence.", fix: "We file the modification first, then you begin production." },
  ],

  costSection: {
    title: "FSSAI licence cost for Sriperumbudur food units",
    lead: "Plan for more than the government fee. Units have a few extra items.",
    cta: { title: "Need a figure for your project report?", sub: "Send your products, capacity and projected sales. We'll share an itemised estimate.", message: "Hi National Filings, please send an itemised FSSAI estimate for a food unit in Sriperumbudur." },
  },
  costs: [
    { icon: "Landmark", label: "Government", title: "Licence fee", line: "Varies with the licence type and the size or activity of the unit." },
    { icon: "FileSignature", label: "National Filings", title: "File preparation and filing", line: "Quoted after we see your products and drawings, before any work begins." },
    { icon: "SearchCheck", label: "Laboratory", title: "Water and product tests", line: "Booked with a laboratory of your choice and paid to them." },
    { icon: "FilePen", label: "Your engineer", title: "Drawings", line: "If you need a scaled plan, your engineer or draughtsman charges for it." },
  ],

  faqTitle: "Food units in Sriperumbudur: FSSAI answers",
  faqs: [
    { q: "Can National Filings set up the company and the FSSAI licence?", a: "Yes. We can incorporate the company, get GST, and then apply for FSSAI in the company's name. Doing it in this order avoids changing names on the licence later." },
    { q: "Does National Filings prepare the food safety plan?", a: "We help you document it, using your actual process, cleaning routine and checks. It should describe what really happens in your unit, because an officer may compare the two." },
    { q: "Can National Filings visit our unit in Sriperumbudur?", a: "Ask us when you share the project details. Drawings, photos and a video call are enough for many units. If a visit is useful, we'll discuss the time and cost first." },
    { q: "Will National Filings reply to FSSAI's inspection remarks?", a: "Yes. Send us the report. We explain each remark, suggest what to correct and draft the reply with your photos and documents. Physical corrections have to be done by the unit." },
    { q: "Does a factory canteen in Sriperumbudur need FSSAI?", a: "Yes. A canteen feeding employees is a food business, even at subsidised prices. The party running the kitchen, either the factory or its contractor, should hold the approval." },
    { q: "Can a new food unit apply before the machines are installed?", a: "You can prepare the file early. For the application itself, the premises and equipment details must be settled, since the unit may be inspected. Trial plans aren't a substitute for a ready unit." },
    { q: "Does a contract manufacturer need its own FSSAI licence?", a: "Yes. The unit that makes the product needs approval for that address and product. The brand owner who sells it needs their own as well, and the label should name both correctly." },
    { q: "Is packaged drinking water treated differently by FSSAI?", a: "It gets closer attention than many foods, with stricter testing and record keeping. Speak to us before buying machines, so the source, lab and layout requirements are clear." },
    { q: "Do I need a separate FSSAI licence to export food?", a: "Exporters need FSSAI for the food business they run in India, along with an import export code and any papers the buying country asks for. We'll check your route before filing." },
    { q: "What records should a food unit keep after getting the licence?", a: "Keep records of purchases, production batches, cleaning, pest control, staff health checks, tests and dispatches. Good records make inspections quicker and help you trace a batch if there's a complaint." },
  ],

  related: nearbyAreas("L2-A12"),
  final: { title: "Plan FSSAI for your Sriperumbudur unit from day one", sub: "Share your product, shed size and target date. We'll map out the filing.", message: "Hi National Filings, I want to plan the FSSAI licence for my food unit in Sriperumbudur." },
  catalogue: ["FSSAI registration in Sriperumbudur", "Food factory FSSAI licence in Sriperumbudur", "Industrial canteen FSSAI in Sriperumbudur", "FSSAI licence modification in Sriperumbudur"],
};
