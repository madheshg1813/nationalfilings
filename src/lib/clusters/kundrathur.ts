import type { LicencePageData } from "../licences/types";
import { companyAreaPage } from "./area-pages/company";
import { card, faq, labelled, mistake } from "./area-pages/kit";

const base = companyAreaPage({
  id: "P1-A1",
  area: "Kundrathur",
  kicker: "Kundrathur, Chennai 600069",
  sub: "Starting a business in Kundrathur? Sit down with us in Karaima Nagar, choose between a company, LLP or firm, and we'll do the filing.",
});

/**
 * P1-A1 · Company Registration in Kundrathur (/chennai/company-registration-in-kundrathur).
 * Written by hand for the town our office is in, so it shares only the page design with the other area pages.
 * Local facts used on the Kundrathur pages (checked 2026-12-24): Kundrathur is the taluk headquarters, in Kancheepuram
 * district, run by Kundrathur Municipality; it has a Sub-Registrar office; the Thirumudivakkam industrial estate is
 * about 3 km away. Legal facts are the ones listed in area-pages/company.ts.
 */
export const kundrathurPage: LicencePageData = {
  ...base,
  meta: {
    ...base.meta,
    description: "Company registration in Kundrathur with a local office. Choose between a private limited company, LLP, OPC or firm, and we prepare and file everything.",
  },
  benefitsSection: {
    title: "When a Kundrathur business should register as a company",
    lead: "Plenty of good businesses here run for years as a proprietorship. These are the points where a company or LLP starts to make sense.",
    cta: {
      title: "Not sure you need a company yet?",
      sub: "Tell us what you do and who is involved. If a simpler registration is enough, we'll say so.",
      message: "Hi National Filings, I run a business in Kundrathur. Should I register a company?",
    },
  },
  benefits: [
    card("Factory", "A large buyer asks for it", "Bigger factories often want vendors to be a registered company or LLP."),
    card("Users", "A partner is joining", "Shares or an LLP agreement put each person's stake in writing."),
    card("ShieldCheck", "The risk is growing", "Loans, machines and staff are safer in an entity separate from your family's assets."),
    card("Landmark", "You need a business loan", "Banks look for clear accounts in the name of the business."),
    card("TrendingUp", "Someone wants to invest", "Only a company can give an investor shares."),
    card("RefreshCw", "The next generation is coming in", "Shares are easier to pass on than a shop in one person's name."),
  ],
  applicantsSection: {
    title: "Who registers a business with us in Kundrathur",
    lead: "Some are starting out. Others have traded for years and now need a formal structure.",
  },
  applicants: [
    card("Factory", "Workshop owners", "Units around the Thirumudivakkam estate that supply auto part makers."),
    card("HardHat", "Builders and developers", "Partners taking up house and layout projects together."),
    card("Store", "Family businesses", "Shops moving from one owner to brothers, sons or daughters."),
    card("Laptop", "People leaving a job", "IT and service professionals starting on their own from home."),
    card("GraduationCap", "Tuition and training centres", "Owners who want to open a second branch."),
    card("ShoppingCart", "Home-based sellers", "Food, clothing and craft sellers going online."),
  ],
  highlights: {
    eyebrow: "Choosing",
    title: "Company, LLP or firm: a Kundrathur owner's guide",
    lead: "Start with who owns the business and how much risk it carries.",
    items: [
      labelled("Building2", "For growth", "Private limited company", "Two or more owners. Limited liability, and shares for investors. An audit is needed every year.", true),
      labelled("Handshake", "For partners", "LLP", "Limited liability without share capital. Audit only above set limits, so running costs are lower."),
      labelled("UserRound", "For one owner", "One Person Company", "A company with a single member and a nominee who steps in if needed."),
      labelled("Store", "For a simple start", "Proprietorship or partnership", "Cheap and quick. You are personally responsible for the debts."),
    ],
  },
  documentsSection: {
    title: "Papers to keep ready before you visit us",
    lead: "The owner's identity papers are easy. The office address is where most applications get stuck.",
  },
  documents: [
    { icon: "IdCard", title: "For each owner", items: ["PAN card", "Aadhaar card", "Passport-size photo", "Recent bank statement or phone bill"], hint: "The name must be spelt the same way on the PAN and Aadhaar. Correct it before filing if it isn't." },
    { icon: "Home", title: "For the registered office", items: ["Electricity bill, not older than two months", "Rental agreement, if rented", "Consent letter from the owner of the property"], hint: "A house in Kundrathur is accepted. It doesn't need to be a commercial building." },
    { icon: "FilePen", title: "About the business", items: ["Two or three name choices", "What the business will do", "How much each owner will invest"], hint: "Avoid names close to an existing company or a registered trademark." },
  ],
  documentsNote: {
    title: "Is the building in a parent's name?",
    sub: "That is common here and it's fine. We'll give you the wording for the consent letter.",
    message: "Hi National Filings, my office address in Kundrathur is in my parent's name. Can I register a company there?",
  },
  processSection: {
    title: "Registering a company from Kundrathur, step by step",
    lead: "There is no company registration office to visit. Everything is filed online with the Ministry of Corporate Affairs.",
    cta: {
      title: "Bring your co-owners along",
      sub: "One meeting with everyone present settles the structure, shares and name in one go.",
      message: "Hi National Filings, my partners and I want to visit your Kundrathur office about registering a company.",
    },
  },
  steps: [
    { title: "Meet and decide", time: "Day 1", sub: "Structure, owners, shares and name choices." },
    { title: "Digital signatures", time: "1 to 2 days", sub: "Each owner who signs verifies by phone and video." },
    { title: "Name application", time: "A few working days", sub: "We search first, then apply to reserve the name." },
    { title: "Incorporation form", time: "After name approval", sub: "Company papers drafted, signed and filed." },
    { title: "Certificate", time: "On approval", sub: "It comes with the company's PAN and TAN." },
  ],
  processNote: "These times are estimates. The Ministry decides when names and forms are approved.",
  mistakesSection: {
    title: "What holds up registrations from Kundrathur",
    lead: "We check for these before filing.",
  },
  mistakes: [
    mistake("Home", "Door numbers that don't match", "Older streets have old and new door numbers, and the bill shows a different one from the agreement.", "We use the address exactly as the electricity bill shows it, and correct the other papers."),
    mistake("SearchX", "A name everyone uses", "Names built on a deity or the town are popular and often taken.", "We suggest a distinct word to go with the name you like."),
    mistake("Users", "Relatives added only for the count", "A second director signed without knowing the duties that come with it.", "We explain the role first, or suggest an OPC instead."),
    mistake("CalendarClock", "Nothing filed after the certificate", "The first filings are due within months, even with no business done.", "We give you the dates on day one and remind you."),
  ],
  costSection: {
    ...base.costSection,
    title: "What you pay to register a company in Kundrathur",
    lead: "The bill has three parts: government fees and stamp duty, digital signatures, and our fee. You see all three in writing first.",
  },
  compliance: {
    eyebrow: "The first year",
    title: "After your Kundrathur company is registered",
    lead: "A new company has to do these even if it hasn't started selling.",
    items: [
      labelled("UserCheck", "Within 30 days", "Appoint an auditor", "The board appoints the first auditor."),
      labelled("Banknote", "Within 180 days", "Declare the start of business", "Owners pay in their share money, then Form INC-20A is filed.", true),
      labelled("CalendarCheck", "Every year", "Accounts and annual return", "Filed with the Ministry after the yearly meeting."),
    ],
  },
  reasonsTitle: "Why start your company with a Kundrathur team",
  reasons: [
    card("MapPinned", "Meet before you decide", "Talk through the options at our office in Karaima Nagar."),
    card("Layers", "GST and tax afterwards", "The same office handles your GST number, returns and yearly filings."),
    card("MessageCircle", "Straight advice", "If a proprietorship is enough for now, we'll tell you."),
  ],
  faqTitle: "Registering a company in Kundrathur: common questions",
  faqs: [
    faq("Can all the owners come to your Kundrathur office together?", "Yes, and it helps. We can settle the name, shares and papers in one meeting. Call ahead so we keep the time free."),
    faq("How long has National Filings been doing registrations?", "Our corporate office is here, and we have handled registrations, tax and compliance for Chennai businesses since 2012. That covers companies, LLPs, firms and proprietorships."),
    faq("Will you help after the company is registered?", "Yes. We can handle the bank account papers, GST, income tax and yearly company filings. You choose which of these you want."),
    faq("Do I have to visit a government office to register a company?", "No. Company and LLP registration is fully online. A partnership firm is different, as it is registered with the Registrar of Firms."),
    faq("Can my house in Kundrathur be the registered office?", "Yes. You need a recent electricity bill and a consent letter from the owner of the house, even if the owner is your parent or spouse."),
    faq("I already run a shop here. Can I turn it into a company?", "Yes. We register the company, then move the stock, licences and GST to it. The old GST number is closed after the new one is active."),
    faq("My wife and I are the only owners. Is that enough for a company?", "Yes. A private limited company needs two directors and two shareholders, and the two of you can be both."),
    faq("How much money must I put in to start?", "There is no legal minimum. Choose an amount that covers the first expenses, because stamp duty and some fees depend on the capital you declare."),
    faq("Which is cheaper to run each year, a company or an LLP?", "Usually an LLP. A company must be audited every year, while a small LLP needs an audit only above set turnover or contribution limits."),
    faq("Does a company name stop others in Kundrathur from using it as a shop name?", "Not fully. It stops another company taking the same name. To protect it as a brand, file a trademark as well."),
  ],
  final: {
    title: "Start your company from Kundrathur",
    sub: "Tell us who the owners are and what the business will do. We'll suggest a structure and list the papers to bring.",
    message: "Hi National Filings, I want to register a company in Kundrathur.",
  },
};
