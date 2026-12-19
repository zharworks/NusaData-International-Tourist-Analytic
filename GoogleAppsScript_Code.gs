// Tempel kode ini ke Extensions > Apps Script di Google Sheets "Masukan dan Laporan Website"
function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents || "{}");
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var timestamp = new Date();
    var mode = data.mode || "official";
    var kontak = mode === "guest" ? (data.guest_id || "GUEST") : (data.email || "-");
    var category = data.category || "Masukan";
    var message = data.message || "";

    if (category === "Pengaduan") {
      var sheetLaporan = ss.getSheetByName("Laporan") || ss.getSheets()[0];
      sheetLaporan.appendRow([
        timestamp,
        mode === "guest" ? "Tamu" : "Pelapor Resmi",
        kontak,
        category,
        data.page_url || "-",
        message,
        "Sedang",
        "Baru"
      ]);
    } else {
      var sheetMasukan = ss.getSheetByName("Masukan") || ss.getSheets()[0];
      sheetMasukan.appendRow([
        timestamp,
        mode === "guest" ? "Tamu" : "Pelapor Resmi",
        kontak,
        category,
        message,
        "Menunggu Review"
      ]);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ status: "sukses" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", pesan: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
