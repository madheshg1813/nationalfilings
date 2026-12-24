import type { LicencePageData } from "../licences/types";
import { gstAreaPage } from "./area-pages/gst";
import { card, faq, labelled, mistake } from "./area-pages/kit";

const base = gstAreaPage({
  id: "P2-A1",
  area: "Kundrathur",
  kicker: "Kundrathur, Chennai 600069",
  sub: "Walk in with your bills or send them on WhatsApp. Our office is in Karaima Nagar, and we look after GST for Kundrathur shops, workshops and contractors.",
});

/**
 * P2-A1 · GST Consultant in Kundrathur (/chennai/gst-consultant-in-kundrathur).
 * Written by hand for the town our office is in, so it shares only the page design with the other area pages.
 * Local facts used on the Kundrathur pages (checked 2026-12-24): Kundrathur is the taluk headquarters, in Kancheepuram
 * district, run by Kundrathur Municipality; it has a Sub-Registrar office; the Thirumudivakkam industrial estate is
 * about 3 km away. Legal facts are the ones listed in area-pages/gst.ts.
 */
export const gstKundrathurPage: LicencePageData = {
  ...base,
  meta: {
    ...base.meta,
    description: "GST consultant in Kundrathur with an office in town. Bring your bills or send them on WhatsApp for registration, returns, credit checks and notices.",
  },
  benefitsSection: {
    title: "What changes when your GST consultant is in Kundrathur",
    lead: "Most GST work can be done online. Having someone nearby matters when the bills are on paper, the figures don't tally or a letter arrives.",
    cta: {
      title: "Have a bag of bills and no time?",
      sub: "Bring them to our office or send photos. We'll sort them and tell you where your GST stands.",
      message: "Hi National Filings, I have my bills ready for GST in Kundrathur. When can I bring them?",
    },
  },
  benefits: [
    card("ReceiptText", "Paper bills are fine", "Bring the month's sales and purchase bills. We enter and sort them before filing."),
    card("SearchCheck", "Missing credit found", "We list the suppliers whose invoices aren't in your GSTR-2B, so you can chase them."),
    card("MessageCircle", "A reminder before the date", "We message you when we need your figures, before the due date and not after it."),
    card("Gavel", "Someone to show the letter to", "Bring a department notice in and we'll explain it across the table."),
    card("UserRound", "The same person each month", "Whoever files your return already knows your shop and your suppliers."),
    card("FilePen", "The return shown first", "You see the tax payable and approve it before we file."),
  ],
  applicantsSection: {
    title: "Kundrathur businesses that need GST help",
    lead: "The town mixes old family shops, new housing and small factories. Each one has a different GST problem.",
  },
  applicants: [
    card("Store", "Shops on the main roads", "Provision, textile, hardware and medical shops with many small purchase bills."),
    card("Factory", "Units near Thirumudivakkam", "Machine shops and part makers supplying larger factories."),
    card("HardHat", "House builders", "Contractors working on the new layouts around the town."),
    card("UtensilsCrossed", "Hotels, tea shops and caterers", "Including catering for weddings and temple functions."),
    card("Truck", "Lorry and van owners", "Goods transport for the factories and building sites nearby."),
    card("Home", "Owners of rented shops", "Commercial rent counts towards the GST limit."),
  ],
  highlights: {
    eyebrow: "By type of work",
    title: "GST points that catch Kundrathur businesses out",
    lead: "These come up often in a town with workshops, builders and shops side by side.",
    items: [
      labelled("Factory", "Workshops", "Job work", "Material sent by a factory for machining must move on a delivery challan and be accounted for. You charge GST on your labour, not on their material.", true),
      labelled("HardHat", "Builders", "Mixed bills for labour and material", "A contract that covers both is treated as a works contract, and the rate depends on the kind of work."),
      labelled("Home", "Landlords", "Rent from shops", "Rent from a commercial building is a taxable service. Rent plus other service income decides whether you must register."),
      labelled("Store", "Retailers", "Composition or regular", "Composition is simpler, but you can't claim credit or issue a tax invoice to business buyers."),
    ],
  },
  documentsSection: {
    title: "What to bring to our Kundrathur office",
    lead: "Bring originals or photos. We scan what we need and give the papers back.",
  },
  documents: [
    { icon: "FilePen", title: "For a new GST number", items: ["PAN and Aadhaar of the owner", "One photograph", "Electricity bill of the shop or house", "Rental agreement, or the owner's consent letter"], hint: "Keep the Aadhaar-linked phone with you. The portal sends an OTP to it." },
    { icon: "CalendarCheck", title: "For monthly returns", items: ["Sales bills or billing software export", "Purchase bills", "Bank statement for the month"], hint: "A phone photo of each bill is enough if the GST number and amount can be read." },
    { icon: "Mail", title: "For a notice", items: ["The notice or its reference number", "Returns for the period it mentions", "Portal login details"], hint: "Check the reply date first and tell us that date when you call." },
  ],
  documentsNote: {
    title: "Changing from another consultant?",
    sub: "Bring your GST number. We'll check which returns are filed, which are pending and what is owed.",
    message: "Hi National Filings, I want to move my GST filing to your Kundrathur office. What do you need?",
  },
  processSection: {
    title: "How a month of GST works with us",
    lead: "Once your number is active, this is the routine for a business that files monthly.",
    cta: {
      title: "Come in and see how it works",
      sub: "We're open Monday to Saturday, 9 am to 7 pm. Call first so the right person is free.",
      message: "Hi National Filings, I'd like to visit your Kundrathur office about GST. What time suits you?",
    },
  },
  steps: [
    { title: "You share the bills", time: "Start of the month", sub: "On paper, by WhatsApp or from your billing software." },
    { title: "Sales return filed", time: "GSTR-1", sub: "Your invoices are reported so business buyers can claim credit." },
    { title: "Credit checked", time: "GSTR-2B", sub: "We compare your purchases with what suppliers reported." },
    { title: "Tax confirmed with you", time: "Before payment", sub: "You see sales, credit and the amount to pay." },
    { title: "Payment and GSTR-3B", time: "By the due date", sub: "You get the filed copy on WhatsApp for your records." },
  ],
  processNote: "Small businesses that choose quarterly returns follow the same routine, with tax still paid monthly.",
  mistakesSection: {
    title: "GST problems people bring to our Kundrathur office",
    lead: "All four are easier to fix early.",
  },
  mistakes: [
    mistake("CalendarClock", "\"There were no sales, so I didn't file\"", "A nil return is still due for every period, and the late fee keeps adding up.", "We file the pending returns in order and set up nil filing on time."),
    mistake("Wallet", "The supplier never uploaded the bill", "You paid GST to the supplier but the credit doesn't appear in your GSTR-2B.", "We send you the list of missing invoices to take up with each supplier."),
    mistake("MapPinned", "The shop has moved", "Letters go to the old address and an officer's visit finds nobody there.", "We amend the registration with proof of the new address."),
    mistake("Percent", "One rate used for everything", "A shop selling many kinds of goods bills them all at a single rate.", "We go through your items and list the right code and rate for each."),
  ],
  costSection: {
    ...base.costSection,
    title: "How we work out GST fees in Kundrathur",
    lead: "Applying for a GST number has no government fee. What you pay us depends on how many bills you have and how often you file.",
  },
  compliance: undefined,
  reasonsTitle: "Why Kundrathur shop owners come to us for GST",
  reasons: [
    card("MapPinned", "Office in Karaima Nagar", "On the Pallavaram road, open Monday to Saturday, 9 am to 7 pm."),
    card("Award", "Working since 2012", "Tax and registration work for businesses across Chennai."),
    card("Layers", "Income tax in the same place", "The team that files your GST can also prepare your income tax return."),
  ],
  faqTitle: "GST questions we hear in Kundrathur",
  faqs: [
    faq("Can I bring my bills to your Kundrathur office every month?", "Yes. Many small shops prefer it. We're open Monday to Saturday, 9 am to 7 pm. If you can't come, send photos on WhatsApp."),
    faq("Is National Filings a local Kundrathur firm?", "Yes. Our corporate office is in Karaima Nagar, Kundrathur, and we have worked with Chennai businesses since 2012. National Filings is run by CBN Advisory India Private Limited."),
    faq("Who will handle my GST once I sign up?", "One person looks after your returns and stays in touch on WhatsApp, so you don't explain your business again every month."),
    faq("Do you visit shops in Kundrathur to collect bills?", "Ask us when you call. For most clients, WhatsApp photos or a short visit to our office is enough."),
    faq("My shop in Kundrathur is small. Do I need a GST number?", "If you sell only goods, you must register once yearly turnover crosses ₹40 lakh. If you provide services, or both goods and services, the limit in Tamil Nadu is ₹20 lakh. Some sellers must register at any turnover, such as those selling goods to other states."),
    faq("I do job work for a factory in Thirumudivakkam. Is that goods or services?", "Working on material that belongs to someone else is a service. The ₹20 lakh limit usually applies, and GST is charged on your labour charges."),
    faq("I rent out two shops. Do I have to charge GST?", "Commercial rent is taxable. You must register and charge GST once your total service income, rent included, crosses ₹20 lakh in a year."),
    faq("My previous consultant stopped filing. Can the GST number be saved?", "Often, yes. If it is still active, we file the pending returns with the late fee and interest. If it was cancelled, there is a time limit to ask for it back, so bring the cancellation order soon."),
    faq("Can I use my house in Kundrathur as the business address for GST?", "Yes. You need proof such as an electricity bill, and a consent letter if the house is in someone else's name."),
    faq("Can one GST number cover my shop and my godown?", "Yes, if both are in Tamil Nadu. The godown is added as an additional place of business with its own address proof."),
  ],
  final: {
    title: "Bring your GST to our Kundrathur office",
    sub: "Tell us what you sell and when you last filed. We'll tell you what is pending and what it will take to put it right.",
    message: "Hi National Filings, I need help with GST for my business in Kundrathur.",
  },
};
