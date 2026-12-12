/**
 * Google Apps Script web app that stores Portfolio "Contact Me" submissions
 * in the Google Sheet this script is bound to.
 *
 * Setup: see README.md -> "Contact form → Google Sheets".
 */
const SHEET_NAME = 'Contact Submissions';
const HEADERS = ['Timestamp', 'Name', 'Email', 'Subject', 'Message'];

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse((e.postData && e.postData.contents) || '{}');
    const clean = (v, max) => String(v || '').trim().slice(0, max);

    const name = clean(data.name, 200);
    const email = clean(data.email, 200);
    const subject = clean(data.subject, 300);
    const message = clean(data.message, 5000);

    if (!name || !email || !message) {
      return json_({ result: 'error', error: 'Missing required fields' });
    }

    // Prefix values that start with = + - @ so Sheets doesn't run them as formulas.
    const safe = (v) => (/^[=+\-@]/.test(v) ? "'" + v : v);

    getSheet_().appendRow([new Date(), safe(name), safe(email), safe(subject), safe(message)]);
    return json_({ result: 'success' });
  } catch (err) {
    return json_({ result: 'error', error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Lets you open the web app URL in a browser to check it's deployed.
function doGet() {
  return json_({ result: 'ok', message: 'Contact form endpoint is running' });
}
