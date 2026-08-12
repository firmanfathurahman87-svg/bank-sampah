// Konfigurasi Nama Sheet Utama untuk Menyimpan Transaksi
const SHEET_NAME = "Transaksi";

// Header Kolom Standar di Google Sheets
const HEADERS = [
  "ID Transaksi",
  "Tanggal",
  "Nama Siswa",
  "Kelas",
  "Jenis Sampah",
  "Berat (kg)",
  "Nilai (Rp/kg)",
  "Total (Rp)",
  "Waktu Server"
];

/**
 * Memproses permintaan POST dari aplikasi web Bank Sampah Sekolah
 * @param {Object} e - Event object bawaan Apps Script Web App
 */
function doPost(e) {
  try {
    const sheet = getOrCreateSheet();
    let data;

    // Membaca data payload JSON yang dikirimkan oleh aplikasi frontend
    if (e && e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    } else {
      throw new Error("Payload data tidak ditemukan atau format tidak sesuai.");
    }

    // Jika data dikirim dalam bentuk Array (Proses Sync Semua Data)
    if (Array.isArray(data)) {
      data.forEach(item => appendTransactionRow(sheet, item));
    } else { // Jika dikirim sebagai objek tunggal (Setoran baru)
      appendTransactionRow(sheet, data);
    }

    // Mengembalikan respon JSON sukses
    return createJsonResponse({
      status: "success",
      message: "Data setoran berhasil disimpan ke Google Sheets."
    });

  } catch (error) {
    // Mengembalikan respon JSON jika terjadi kesalahan
    return createJsonResponse({
      status: "error",
      message: error.toString()
    });
  }
}

/**
 * Memproses permintaan GET untuk cek status service dan baca ringkasan
 */
function doGet(e) {
  try {
    const sheet = getOrCreateSheet();
    const rows = sheet.getDataRange().getValues();

    return createJsonResponse({
      status: "online",
      message: "API Bank Sampah Sekolah siap digunakan.",
      totalData: Math.max(0, rows.length - 1)
    });
  } catch (error) {
    return createJsonResponse({
      status: "error",
      message: error.toString()
    });
  }
}

/**
 * Mengambil sheet "Transaksi" atau membuatnya secara otomatis jika belum ada
 */
function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  // Jika sheet masih kosong, tambahkan header dan beri warna style
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    
    // Memberikan style profesional pada baris header (Emerald)
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setBackground("#047857"); // Emerald 700
    headerRange.setFontColor("#FFFFFF");
    headerRange.setFontWeight("bold");
    headerRange.setHorizontalAlignment("center");
    sheet.setFrozenRows(1);
  }

  return sheet;
}

/**
 * Menambahkan satu baris data transaksi ke dalam Google Sheet
 */
function appendTransactionRow(sheet, trx) {
  const now = new Date();
  const timestampServer = Utilities.formatDate(now, Session.getScriptTimeZone(), "yyyy-MM-dd HH:mm:ss");

  const row = [
    trx.id || "TRX-" + now.getTime(),
    trx.tanggal || timestampServer,
    trx.nama || "",
    trx.kelas || "",
    trx.jenis || "",
    Number(trx.berat) || 0,
    Number(trx.nilai) || 0,
    Number(trx.total) || 0,
    timestampServer
  ];

  sheet.appendRow(row);

  // Menerapkan format angka desimal & mata uang pada baris baru
  const lastRow = sheet.getLastRow();
  sheet.getRange(lastRow, 6).setNumberFormat("0.00"); // Format Berat (kg)
  sheet.getRange(lastRow, 7).setNumberFormat('"Rp "#,##0'); // Format Nilai per kg
  sheet.getRange(lastRow, 8).setNumberFormat('"Rp "#,##0'); // Format Total Rp
}

/**
 * Helper untuk membuat output JSON HTTP response
 */
function createJsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Fungsi pengujian manual (dapat dijalankan dari editor Apps Script)
 */
function testInsertDummyData() {
  const dummyData = {
    id: "TRX-TEST-001",
    tanggal: "2026-08-03 11:00",
    nama: "Budi Santoso",
    kelas: "7-A",
    jenis: "Plastik Botol/Gelas",
    berat: 2.5,
    nilai: 3000,
    total: 7500
  };
  const sheet = getOrCreateSheet();
  appendTransactionRow(sheet, dummyData);
  Logger.log("Uji coba berhasil! Baris tes telah ditambahkan ke Google Sheet.");
}
