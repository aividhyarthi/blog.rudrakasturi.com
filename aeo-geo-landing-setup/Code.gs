/**
 * Catches leads from the landing page form.
 * It (1) adds a row to this Google Sheet and (2) emails you the lead.
 * Follow SETUP.md to install it. Nothing here needs coding knowledge to run.
 */
var NOTIFY_EMAIL = 'rudra@appstudiox.com';   // where lead emails are sent
var SHEET_NAME   = 'Leads';                   // tab name inside the Sheet

function doPost(e) {
  var p = (e && e.parameter) ? e.parameter : {};

  // Spam trap: real visitors never fill this hidden field.
  if (p.company_url) return ok_();

  var name = clean_(p.name), email = clean_(p.email);
  if (!name || !email) return ok_();          // ignore empty or broken posts

  var row = [
    new Date(), name, email, clean_(p.website), clean_(p.whatsapp),
    clean_(p.type), clean_(p.message),
    clean_(p.utm_source), clean_(p.utm_medium), clean_(p.utm_campaign),
    clean_(p.landing_url)
  ];

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Time','Name','Email','Website','WhatsApp','I am a','Message',
                     'utm_source','utm_medium','utm_campaign','Landing URL']);
    sheet.setFrozenRows(1);
  }
  sheet.appendRow(row);

  var body =
    'New free 20-minute call request\n\n' +
    'Name: ' + row[1] + '\nEmail: ' + row[2] + '\nWebsite: ' + row[3] +
    '\nWhatsApp: ' + row[4] + '\nType: ' + row[5] + '\nMessage: ' + row[6] +
    '\n\nAd source: ' + [row[7], row[8], row[9]].join(' / ') +
    '\nLanding URL: ' + row[10];
  MailApp.sendEmail({
    to: NOTIFY_EMAIL,
    replyTo: row[2],
    subject: 'New call request: ' + row[1] + (row[3] ? ' (' + row[3] + ')' : ''),
    body: body
  });
  return ok_();
}

function doGet() { return ContentService.createTextOutput('Lead catcher is running.'); }

function ok_() { return ContentService.createTextOutput('ok'); }

// Stops spreadsheet formulas being injected (=, +, -, @ at the start) and trims length.
function clean_(v) {
  v = String(v || '').trim().slice(0, 1500);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}
