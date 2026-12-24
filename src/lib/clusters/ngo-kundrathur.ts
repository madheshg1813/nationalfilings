import type { LicencePageData } from "../licences/types";
import { ngoAreaPage } from "./area-pages/ngo";
import { card, faq, labelled, mistake } from "./area-pages/kit";

const base = ngoAreaPage({
  id: "P4-A1",
  area: "Kundrathur",
  kicker: "Kundrathur, Chennai 600069",
  sub: "Temple committee, residents' group or family trust? Meet us in Kundrathur and we'll help you choose the form, draft the papers and register it.",
});

/**
 * P4-A1 · NGO Registration in Kundrathur (/chennai/ngo-registration-in-kundrathur).
 * Written by hand for the town our office is in, so it shares only the page design with the other area pages.
 * Local facts used on the Kundrathur pages (checked 2026-12-24): Kundrathur is the taluk headquarters, in Kancheepuram
 * district, run by Kundrathur Municipality; it has a Sub-Registrar office; the Thirumudivakkam industrial estate is
 * about 3 km away. Legal facts are the ones listed in area-pages/ngo.ts.
 */
export const ngoKundrathurPage: LicencePageData = {
  ...base,
  meta: {
    ...base.meta,
    description: "NGO registration in Kundrathur for temple groups, residents' associations and charities. We draft the deed, register it and apply for 12A and 80G.",
  },
  benefitsSection: {
    title: "What a Kundrathur group gains by registering",
    lead: "Many groups here already do good work without any papers. These are the things they can't do until they register.",
    cta: {
      title: "Already collecting money for a cause?",
      sub: "Tell us how you do it today. We'll explain what to put in order first.",
      message: "Hi National Filings, our group in Kundrathur collects money for a cause. How should we register?",
    },
  },
  benefits: [
    card("Banknote", "Stop using a member's account", "Collections go to an account in the group's own name."),
    card("ReceiptText", "Give proper receipts", "Donors can claim a tax deduction once you have 80G approval."),
    card("Building2", "Ask nearby companies for support", "Factories with CSR budgets fund registered bodies that hold the right approvals."),
    card("Landmark", "Own or lease a place", "A hall, library or plot can be held in the organisation's name."),
    card("Users", "Hand over smoothly", "The work carries on when the founders step back."),
    card("Handshake", "Sign with schools and hospitals", "They need a legal body to sign an agreement with."),
  ],
  applicantsSection: {
    title: "Groups that come to us in Kundrathur",
    lead: "Kundrathur is known for its temples, and it is growing quickly with new housing. Both bring people together for a purpose.",
  },
  applicants: [
    card("Landmark", "Temple and festival groups", "Devotees who organise annadhanam, festivals and upkeep."),
    card("Home", "Residents' associations", "New layouts and apartments that share the cost of roads, water and security."),
    card("GraduationCap", "Free tuition and libraries", "Volunteers who teach children in the evenings."),
    card("HeartHandshake", "Family trusts", "Families who give scholarships or medical help in a parent's memory."),
    card("Leaf", "Lake and tree groups", "Neighbours looking after water bodies and open land."),
    card("Award", "Sports and youth clubs", "Clubs that want a ground, sponsors and a bank account."),
  ],
  highlights: {
    eyebrow: "Which one fits",
    title: "Trust, society or company for your Kundrathur group",
    lead: "Think about who should be in control ten years from now.",
    items: [
      labelled("ScrollText", "Family or a few founders", "Trust", "The founders choose the trustees. The deed is registered at a Sub-Registrar office, and Kundrathur has one.", true),
      labelled("Users", "Residents and clubs", "Society", "At least seven members, with a committee elected by them. Registered with the District Registrar."),
      labelled("Building2", "Larger plans", "Section 8 company", "Registered online with the Ministry of Corporate Affairs. More yearly filing, and well understood by corporate donors."),
      labelled("Landmark", "Temple groups", "Purely religious work", "It can be registered for tax exemption, but its donors don't get the 80G deduction."),
    ],
  },
  documentsSection: {
    title: "What your Kundrathur group should collect first",
    lead: "Ask one person to gather everything. It saves weeks of messages.",
  },
  documents: [
    { icon: "IdCard", title: "From every founder", items: ["PAN and Aadhaar copies", "Two photographs", "Phone number and occupation"], hint: "For a trust, the trustees and two witnesses go to the registration office in person." },
    { icon: "Home", title: "For the address", items: ["Electricity bill or property tax receipt", "Consent letter from the owner"], hint: "A founder's house is fine. If you meet in a hall or temple, you need its owner's written consent." },
    { icon: "FilePen", title: "About the work", items: ["What you do, in your own words", "Who is helped and how they are chosen", "Photos or accounts of past work"], hint: "Tamil or English is fine. We draft the legal wording." },
  ],
  documentsNote: {
    title: "Have an old deed at home?",
    sub: "Bring it. Sometimes an existing trust can be brought up to date, so you don't have to start again.",
    message: "Hi National Filings, we have an old trust deed in Kundrathur. Can you check if it can still be used?",
  },
  processSection: {
    title: "Registering a trust in Kundrathur, start to finish",
    lead: "This is the route most small groups take. A society or Section 8 company follows its own steps, which we explain when we meet.",
    cta: {
      title: "Bring your committee",
      sub: "It is easier to agree on names, powers and rules when everyone is in the room.",
      message: "Hi National Filings, our committee would like to meet at your Kundrathur office about registering a trust.",
    },
  },
  steps: [
    { title: "Agree on the purpose", time: "First meeting", sub: "What the trust will do, for whom, and who the trustees are." },
    { title: "Draft the deed", time: "2 to 5 days", sub: "You read it, in plain words, before it goes on stamp paper." },
    { title: "Register it", time: "By appointment", sub: "Trustees and witnesses sign at the Sub-Registrar office." },
    { title: "PAN and bank account", time: "After registration", sub: "Opened in the name of the trust." },
    { title: "Tax approvals", time: "Form 104", sub: "Provisional registration, so income is exempt and donors get their deduction." },
  ],
  processNote: "Appointment dates and approval times are set by the government offices, so these times are estimates.",
  mistakesSection: {
    title: "Mistakes Kundrathur groups ask us to undo",
    lead: "Each one is simple to avoid while the deed is still a draft.",
  },
  mistakes: [
    mistake("FileWarning", "A deed copied from a friend's trust", "It lists work you don't do and leaves out what you do, and the tax office asks questions.", "We write the purpose from your own description."),
    mistake("TriangleAlert", "Temple work and charity in one deed", "Mixing the two can cost you the 80G approval that donors want.", "We explain the choice, and suggest separate bodies where that works better."),
    mistake("Coins", "Festival collections with no names", "Large anonymous donations can be taxed at 30%.", "A receipt book and donor list from the first collection."),
    mistake("CalendarClock", "The first approval left to run out", "Provisional approval is temporary and must be changed to regular registration.", "We note the date and file Form 105 for you."),
  ],
  costSection: {
    ...base.costSection,
    title: "What it costs to register an NGO from Kundrathur",
    lead: "A trust, a society and a Section 8 company each have their own government charges. We write them down for you beside our fee.",
  },
  compliance: undefined,
  reasonsTitle: "Why Kundrathur groups register with us",
  reasons: [
    card("MapPinned", "Close enough to meet often", "Committees usually need more than one meeting. We're in Karaima Nagar."),
    card("ScrollText", "Papers you can understand", "We go through the deed clause by clause before you sign."),
    card("Layers", "Accounts and returns later", "The yearly tax return can be handled here too."),
  ],
  faqTitle: "Trust and NGO questions from Kundrathur",
  faqs: [
    faq("Can our whole committee meet you in Kundrathur?", "Yes. Tell us how many people are coming and we'll fix a time between 9 am and 7 pm, Monday to Saturday."),
    faq("Do you help small groups with little money?", "Yes. We tell you the lowest-cost structure that suits your work, and which approvals can wait until you need them."),
    faq("Will you explain the deed in Tamil?", "Ask for it when you book the meeting. The aim is that every trustee understands what they are signing."),
    faq("Do you stay involved after the trust is registered?", "If you want us to. We can apply for 12A, 80G and NGO Darpan, and file the yearly tax return."),
    faq("Where is a trust registered in Kundrathur?", "At a Sub-Registrar office. Kundrathur has its own. We confirm which office covers your trust's address before booking the appointment."),
    faq("Can a temple committee register as a trust?", "Yes, if the committee runs its own activity, such as annadhanam or a festival. The temple itself may come under other rules, so tell us who manages it before anything is drafted."),
    faq("Should our apartment association be a trust or a society?", "A society usually suits residents better because the members elect the committee. Apartment owners may also come under the state's apartment ownership law, so we check that first."),
    faq("Can two people from one family start a trust?", "Yes, two trustees are enough. The benefit must go to the public, though, and not to the family."),
    faq("Can we ask factories near Kundrathur for CSR money?", "Yes, but most need you to have 12A, 80G, Form CSR-1 and three years of similar work. A new trust can use that time to keep good records."),
    faq("Can the trust pay someone to run the work?", "Yes. A fair salary for real work is allowed. Sharing out surplus money among the trustees is not."),
  ],
  final: {
    title: "Give your Kundrathur group a legal footing",
    sub: "Tell us what you do and who is involved. We'll suggest the right form and what to bring to the first meeting.",
    message: "Hi National Filings, we want to register a trust or NGO in Kundrathur.",
  },
};
