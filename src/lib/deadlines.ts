/**
 * Filing deadlines shown above the hero by <DeadlineNotice />. No extension found for either when checked on 2026-12-24.
 * If the government extends one, change the wording and `until` together.
 */
const until = "2027-01-01T00:00:00+05:30";

export const belatedReturnNotice = {
  title: "Missed your income tax return?",
  line: "31 December 2026 is the last day to file a belated return for FY 2025-26. Late fees apply.",
  message: "Hi National Filings, I missed my income tax return for FY 2025-26. Can you help me file before 31 December?",
  until,
};

export const gstAnnualReturnNotice = {
  title: "GST annual return due 31 December 2026.",
  line: "GSTR-9 for FY 2025-26 is mandatory if your turnover is above ₹2 crore.",
  message: "Hi National Filings, I need help filing my GST annual return (GSTR-9) for FY 2025-26.",
  until,
};
