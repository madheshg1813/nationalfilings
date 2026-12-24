/**
 * National Filings: website enquiries → Google Sheet (+ email alert).
 *
 * Setup (5 minutes), in the "National Filings - Website Leads" sheet:
 * 1. Extensions → Apps Script. Replace the code with this file. Set NOTIFY_EMAIL below if you want an email per lead. Save.
 * 2. Choose "setup" in the function list and press Run. Allow access. The log shows a secret; copy it.
 * 3. Deploy → New deployment → type "Web app". Execute as: Me. Who has access: Anyone. Deploy and copy the web app URL.
 * 4. On Railway set LEAD_WEBHOOK_URL to that URL and LEAD_WEBHOOK_SECRET to the secret.
 * After editing this script later, use Deploy → Manage deployments → Edit → New version, so the URL stays the same.
 *
 * The secret is kept in the script's own settings, never in this file, because the repository is public.
 * The team fills in the columns after "Form page"; rows for calls and WhatsApp messages can be typed in by hand.
 */
const NOTIFY_EMAIL = ""; // comma-separate several; leave empty for no email
const TAB = "Leads";
const HEADERS = ["Received", "Name", "Phone", "Email", "Service", "City", "Message", "Form page", "Source", "Status", "Handled by", "Next follow-up", "Deal value (₹)", "Notes"];

/** Run once: makes the secret and shows it in the log */
function setup() {
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty("SECRET")) props.setProperty("SECRET", Utilities.getUuid() + Utilities.getUuid());
  Logger.log("LEAD_WEBHOOK_SECRET = " + props.getProperty("SECRET"));
  SpreadsheetApp.getActiveSpreadsheet().getSheets(); // asks for access to the sheet now, not on the first lead
  if (NOTIFY_EMAIL) MailApp.getRemainingDailyQuota(); // same for email
}

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    const secret = PropertiesService.getScriptProperties().getProperty("SECRET");
    if (!secret || d.secret !== secret) return reply({ ok: false, error: "bad secret" });

    const book = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = book.getSheetByName(TAB) || book.insertSheet(TAB);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
      sheet.setFrozenRows(1);
    }
    // Leading apostrophe stops Sheets treating text like "+91 …" or "=…" as a number or formula
    const cell = (v) => "'" + String(v || "");
    sheet.appendRow([new Date(), cell(d.name), cell(d.phone), cell(d.email), cell(d.service), cell(d.city), cell(d.message), cell(d.page), "Website form", "New"]);

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        replyTo: d.email || undefined,
        subject: "New enquiry: " + d.service + " – " + d.name,
        body: ["Name: " + d.name, "Phone: " + d.phone, "Email: " + (d.email || "–"), "Service: " + d.service, "City: " + (d.city || "–"), "Message: " + (d.message || "–"), "", SpreadsheetApp.getActiveSpreadsheet().getUrl()].join("\n"),
      });
    }
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  }
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
