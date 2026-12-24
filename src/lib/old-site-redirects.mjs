/**
 * Pages of the previous WordPress site (live until 2025) and the page that now covers the same topic.
 * next.config.mjs turns each one into a permanent redirect. Old pages with no matching page are left out on purpose:
 * sending them to an unrelated page would be treated as "not found" by Google anyway.
 */
const oldPagesByNewPage = {
  "/chennai/12a-80g-registration-service": [
    "/80g-and-12a-registration",
  ],
  "/about": [
    "/about-us",
    "/aboutus.html",
  ],
  "/chennai/roc-compliance-service": [
    "/annual-compliance-of-a-pvt-ltd-company",
    "/annual-filing-for-llp",
    "/compliance",
    "/event-based-compliances",
    "/event-based-compliances-for-companies",
    "/secretarial-compliances",
  ],
  "/chennai/company-registration": [
    "/business-registration",
    "/private-limited-company-registration-online-in-india",
  ],
  "/chennai/gst-return-filing-service": [
    "/category/gst-return",
    "/gst-return-filing",
    "/how-to-file-gst-return-online",
  ],
  "/chennai/ngo-registration": [
    "/category/ngo-registration",
    "/ngo",
    "/ngo-registration",
  ],
  "/contact": [
    "/contact-us",
    "/contactus.html",
    "/enquiry.html",
    "/reach-us",
  ],
  "/chennai/copyright-registration-service": [
    "/copyright-registration",
  ],
  "/chennai/digital-signature-certificate": [
    "/digital-signature-certificate",
  ],
  "/chennai/income-tax-consultant": [
    "/file-income-tax-return-in-india",
    "/income-tax",
    "/itr-1-return-filing",
    "/itr-2-return-filing",
    "/itr-3-return-filing",
    "/itr-4-return-filing",
    "/itr-5-return-filing",
    "/itr-6-return-filing",
    "/itr-7-return-filing",
    "/itr-8-return-filing",
    "/tax-filing",
    "/taxation",
  ],
  "/chennai/gst-consultant-service": [
    "/gst",
    "/gst-advisory",
  ],
  "/chennai/gst-registration-service": [
    "/gst-registration",
  ],
  "/chennai/iec-registration": [
    "/iec-registration",
  ],
  "/": [
    "/index.html",
    "/registrations",
    "/services.html",
  ],
  "/chennai/iso-certification": [
    "/iso-registration",
  ],
  "/chennai/llp-registration-service": [
    "/limited-liability-partnership",
  ],
  "/chennai/msme-registration": [
    "/msme-registration",
  ],
  "/chennai/one-person-company-registration-service": [
    "/one-person-company",
  ],
  "/chennai/fssai-registration": [
    "/online-fssai-license",
  ],
  "/chennai/partnership-firm-registration-service": [
    "/partnership",
    "/partnership-firm-registration",
  ],
  "/chennai/pf-esi-registration-service": [
    "/pf-registration",
  ],
  "/chennai/private-limited-registration-service": [
    "/private-limited-company",
    "/private-limited-company-registration",
    "/private-limited-company-registration-in-chennai",
    "/private-limited-company-registration-online",
  ],
  "/chennai/section-8-company-registration-service": [
    "/section-8-company-registration",
  ],
  "/chennai/shop-establishment-registration": [
    "/shop-establishment-license",
  ],
  "/chennai/society-registration-service": [
    "/society-registration",
  ],
  "/chennai/proprietorship-registration-service": [
    "/sole-proprietorship-registration",
  ],
  "/chennai/trademark-registration": [
    "/trademark-registration",
    "/trademark-registration-in-chennai",
  ],
  "/chennai/trust-registration-service": [
    "/trust-registration",
  ],
};

export const oldSiteRedirects = Object.entries(oldPagesByNewPage).flatMap(([destination, sources]) =>
  sources.map((source) => ({ source, destination, permanent: true })),
);
