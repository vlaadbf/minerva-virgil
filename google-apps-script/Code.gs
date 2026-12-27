/**
 * Primește confirmările (RSVP) de pe site și le adaugă în foaia Google Sheets.
 * Se lipește în Extensii → Apps Script din foaia ta. Vezi README pentru pași.
 */
const SHEET_NAME = "RSVP";
// Apare când deschizi linkul /exec în browser: așa vezi ce versiune e publicată.
const VERSIUNE = "v3 (fără însoțitori, cu nopți cazare)";
const HEADERS = [
  "Data trimiterii", "Nume", "Participare", "Adulți", "Copii",
  "Meniu copil", "Cazare", "Nopți cazare", "Telefon", "Mesaj",
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = getSheet_();
    const p = e.parameter || {};
    sheet.appendRow([
      new Date(),
      clean_(p.nume),
      clean_(p.participare),
      Number(p.adulti) || 0,
      Number(p.copii) || 0,
      clean_(p.meniu),
      clean_(p.cazare),
      p.nopti ? Number(p.nopti) || clean_(p.nopti) : "",
      clean_(p.telefon),
      clean_(p.mesaj),
    ]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput("RSVP activ ✔ " + VERSIUNE);
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
  // Ține antetul la zi dacă se adaugă sau se redenumesc coloane.
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS])
    .setFontWeight("bold").setBackground("#e9e8e6");
  sheet.setFrozenRows(1);
  return sheet;
}

// Împiedică formulele injectate (ex. "=HYPERLINK(...)") și limitează lungimea.
function clean_(v) {
  let s = String(v == null ? "" : v).trim().slice(0, 1000);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}
