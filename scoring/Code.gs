// Google Apps Script: stores one row per match hole in a "Holes" tab of the score sheet.
// Set PIN in the Apps Script editor only. Don't commit the real one.
var PIN = "CHANGE-ME";

function sheet_() {
  var book = SpreadsheetApp.getActiveSpreadsheet();
  return book.getSheetByName("Holes") || book.insertSheet("Holes");
}

function json_(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);
}

function rows_() {
  var s = sheet_();
  return s.getLastRow() ? s.getRange(1, 1, s.getLastRow(), 3).getValues() : [];
}

function doGet() {
  return json_({ ok: true, holes: rows_() });
}

function doPost(e) {
  var body = JSON.parse(e.postData.contents);
  if (String(body.pin) !== PIN) return json_({ ok: false, error: "pin" });
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var rows = rows_();
    var at = rows.length;
    for (var i = 0; i < rows.length; i++) {
      if (rows[i][0] === body.match && Number(rows[i][1]) === Number(body.hole)) { at = i; break; }
    }
    sheet_().getRange(at + 1, 1, 1, 3).setValues([[String(body.match), Number(body.hole), String(body.result || "")]]);
    return json_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}
