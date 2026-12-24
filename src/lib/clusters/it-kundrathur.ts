import type { LicencePageData } from "../licences/types";
import { incomeTaxAreaPage } from "./area-pages/income-tax";
import { card, faq, labelled, mistake } from "./area-pages/kit";

const base = incomeTaxAreaPage({
  id: "P3-A1",
  area: "Kundrathur",
  kicker: "Kundrathur, Chennai 600069",
  sub: "Salary, rent, a shop or a plot sale: sit with someone in Kundrathur who will explain your tax, then file the return for you.",
});

/**
 * P3-A1 · Income Tax Consultant in Kundrathur (/chennai/income-tax-consultant-in-kundrathur).
 * Written by hand for the town our office is in, so it shares only the page design with the other area pages.
 * Local facts used on the Kundrathur pages (checked 2026-12-24): Kundrathur is the taluk headquarters, in Kancheepuram
 * district, run by Kundrathur Municipality; it has a Sub-Registrar office; the Thirumudivakkam industrial estate is
 * about 3 km away. Legal facts are the ones listed in area-pages/income-tax.ts.
 */
export const itKundrathurPage: LicencePageData = {
  ...base,
  meta: {
    ...base.meta,
    description: "Income tax consultant in Kundrathur for salaried staff, shop owners, landlords and pensioners. Visit our office or file your return through WhatsApp.",
  },
  benefitsSection: {
    title: "Tax help in Kundrathur, face to face",
    lead: "Filing websites work well when your income is simple. Come to us when it isn't, or when you'd rather have it explained.",
    cta: {
      title: "Not sure what counts as income?",
      sub: "Bring what you have. We'll go through it with you and list what is missing.",
      message: "Hi National Filings, I'd like to sit with someone in Kundrathur about my income tax.",
    },
  },
  benefits: [
    card("Eye", "You see the working", "We show how the tax was arrived at, line by line."),
    card("ArrowLeftRight", "Old and new regime side by side", "Two figures on one page, so the choice is clear."),
    card("SearchCheck", "Nothing left out", "Bank interest, dividends and share sales are checked against the department's own statement."),
    card("Users", "The whole family together", "Parents', spouse's and your own returns handled in one visit."),
    card("Mail", "Letters explained", "Show us the message from the department and we'll say whether it is serious."),
    card("FileCheck2", "Copies kept in order", "Your past returns are ready when a bank or visa office asks."),
  ],
  applicantsSection: {
    title: "Whose returns we file in Kundrathur",
    lead: "People here often have more than one kind of income in the same year.",
  },
  applicants: [
    card("Briefcase", "Factory and office staff", "People who work in Sriperumbudur, Porur and Guindy and live here."),
    card("Store", "Shop owners", "Traders with cash and UPI sales and no formal accounts."),
    card("Home", "House owners with tenants", "Rent from a portion upstairs, a second house or a shop."),
    card("Landmark", "People who sold land or a house", "Capital gains need planning before the money is spent."),
    card("UserRound", "Pensioners", "Pension, deposit interest and refunds of tax deducted by the bank."),
    card("Truck", "Drivers and contractors", "Income with tax deducted by the companies that hire them."),
  ],
  highlights: {
    eyebrow: "Property and rent",
    title: "Income tax on Kundrathur property",
    lead: "Land and house sales bring many people to our office. Come before you sign, if you can.",
    items: [
      labelled("Landmark", "Selling", "Capital gains", "The holding period decides the rate. Reinvesting in a house can reduce the tax, within time limits.", true),
      labelled("Scale", "Registering", "Guideline value", "If the sale price is well below the government's guideline value, tax may be worked out on the higher figure."),
      labelled("ReceiptText", "Buying", "1% tax deducted at source", "A buyer paying ₹50 lakh or more must deduct 1% and deposit it for the seller."),
      labelled("Home", "Renting out", "Rental income", "Property tax you paid and a standard 30% deduction come off the rent before tax."),
    ],
  },
  documentsSection: {
    title: "What to carry for your tax return",
    lead: "Pick the list that fits you. If two apply, bring both.",
  },
  documents: [
    { icon: "Briefcase", title: "If you have a salary", items: ["Form 16 from each employer", "Rent receipts, if you claim HRA", "Insurance, PF and school fee proofs"], hint: "Changed jobs during the year? We need Form 16 from both employers." },
    { icon: "Store", title: "If you run a business", items: ["Bank statements for the full year", "Sales and purchase totals, or GST returns", "Loan statements"], hint: "No account books? Many small businesses can use the presumptive scheme." },
    { icon: "Home", title: "If you have property", items: ["Rental agreement and property tax receipt", "Home loan interest certificate", "Sale and purchase deeds, if you sold"], hint: "For inherited property, bring the original owner's purchase papers too." },
  ],
  documentsNote: {
    title: "Lost your Form 16?",
    sub: "We can usually start from the tax records linked to your PAN and ask your employer for a copy.",
    message: "Hi National Filings, I don't have my Form 16. Can you still file my return in Kundrathur?",
  },
  processSection: {
    title: "One visit to file your income tax return",
    lead: "Simple returns are often ready the same week. Business and property cases take longer.",
    cta: {
      title: "Pick a time that suits you",
      sub: "We're open until 7 pm, Monday to Saturday, so you can come after work.",
      message: "Hi National Filings, can I visit your Kundrathur office after work about my income tax return?",
    },
  },
  steps: [
    { title: "Talk through the year", time: "First visit", sub: "Jobs, rent, sales, loans and investments." },
    { title: "Check the tax records", time: "Same day", sub: "Your AIS and Form 26AS show what the department knows." },
    { title: "Work out the tax", time: "1 to 3 days", sub: "Both regimes, with every deduction you can prove." },
    { title: "You approve", time: "On WhatsApp or here", sub: "Nothing is filed until you agree to the figures." },
    { title: "File and verify", time: "With an OTP", sub: "The return counts only after it is verified." },
  ],
  processNote: "How quickly a refund arrives is up to the Income Tax Department.",
  mistakesSection: {
    title: "Tax slips we see among Kundrathur families",
    lead: "Small gaps cause most of the messages people bring in.",
  },
  mistakes: [
    mistake("Coins", "Deposit interest forgotten", "The bank reports interest to the department even when no tax was deducted.", "We match every account with your AIS."),
    mistake("Briefcase", "Two employers, one Form 16", "Both gave you the same basic exemption, so too little tax was deducted.", "We add the two salaries and work out the balance before filing."),
    mistake("Landmark", "Sale money spent before planning", "The time to reinvest or use a capital gains account passes.", "We set out the dates as soon as you have a buyer."),
    mistake("Hourglass", "Return filed but not verified", "An unverified return is treated as if it was never filed.", "We stay with you until the acknowledgement arrives."),
  ],
  costSection: {
    ...base.costSection,
    title: "Income tax filing charges at our Kundrathur office",
    lead: "The department charges nothing to file a return. Our fee depends on how many kinds of income you have, and you hear it before we begin.",
  },
  reasonsTitle: "Why Kundrathur families file with us",
  reasons: [
    card("Clock", "Open after office hours", "Until 7 pm on weekdays and Saturdays."),
    card("Award", "Filing since 2012", "Returns and replies for people across Chennai."),
    card("Headset", "Reachable later", "If a letter comes months afterwards, you know where to find us."),
  ],
  faqTitle: "Income tax questions from Kundrathur",
  faqs: [
    faq("Can I come to your Kundrathur office after work?", "Yes. We're open until 7 pm from Monday to Saturday. Call before you start so someone is free to sit with you."),
    faq("Will my income details stay private?", "Yes. We use them only to prepare your return and to reply to the department for you."),
    faq("Can you file returns for my parents too?", "Yes. Bring their PAN, Aadhaar, pension papers and bank statements. They need to be reachable for the OTP."),
    faq("What do I do if a tax message arrives after you file?", "Send it to us or bring it in. We'll tell you what it means and whether a reply is needed."),
    faq("I sold a plot in Kundrathur this year. How is it taxed?", "The profit is a capital gain. The rate depends on how long you held the plot, and part of the gain may be exempt if you buy or build a house in time. Bring both deeds and we'll work it out."),
    faq("I rent out the upper floor of my house. Must I show the rent?", "Yes. Rent is taxable, but property tax you paid and a 30% standard deduction are taken off first. Interest on a loan for that house may also reduce it, depending on the regime."),
    faq("My shop has no accounts. Can I still file?", "Usually. Small businesses can declare a set percentage of turnover as profit under the presumptive scheme, without full books. We check whether you qualify."),
    faq("Tax was deducted from my contract payments. Can I get it back?", "If more was deducted than you owe, yes. You have to file a return to claim the refund."),
    faq("My income is low this year. Is there any point in filing?", "It can help. Banks and visa offices ask for past returns, and it is the only way to recover tax already deducted."),
    faq("I missed the last date. What now?", "A belated return is allowed for a limited time with a late fee. After that, an updated return may still be possible. Come soon, because the choices shrink with each deadline."),
  ],
  final: {
    title: "Sit down with a tax consultant in Kundrathur",
    sub: "Tell us how you earned this year. We'll list the papers you need and give you the fee before starting.",
    message: "Hi National Filings, I need help with my income tax return in Kundrathur.",
  },
};
