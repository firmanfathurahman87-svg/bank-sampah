// ... existing code ...
/**
 * Memproses permintaan GET untuk cek status service dan baca ringkasan
 */
function doGet(e) {
  try {
    // Jika dipanggil oleh aplikasi frontend dengan parameter action=json
    if (e && e.parameter && e.parameter.action === "json") {
      const sheet = getOrCreateSheet();
      const rows = sheet.getDataRange().getValues();
      return createJsonResponse({
        status: "online",
        message: "API Bank Sampah Sekolah siap digunakan.",
        totalData: Math.max(0, rows.length - 1)
      });
    }

    // Tampilan halaman petunjuk visual jika URL Apps Script dibuka langsung di browser
    const htmlOutput = `
      <!DOCTYPE html>
      <html>
      <head>
        <base target="_top">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; text-align: center; padding: 40px 20px; background-color: #f1f5f9; color: #334155; }
          .card { background: white; max-width: 520px; margin: 0 auto; padding: 32px; border-radius: 16px; box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1); border: 1px solid #e2e8f0; }
          .icon { font-size: 48px; margin-bottom: 12px; }
          h2 { color: #047857; margin-top: 0; font-size: 22px; }
          p { font-size: 14px; line-height: 1.6; color: #64748b; }
          .status { display: inline-block; background: #dcfce7; color: #166534; padding: 6px 14px; border-radius: 20px; font-weight: bold; font-size: 13px; margin: 10px 0; }
          ol { text-align: left; font-size: 13px; line-height: 1.8; color: #334155; background: #f8fafc; padding: 16px 16px 16px 36px; border-radius: 10px; border: 1px solid #cbd5e1; }
        </style>
      </head>
      <body>
        <div class="card">
          <div class="icon">🌱</div>
          <h2>API Bank Sampah Sekolah Aktif!</h2>
          <div class="status">✓ Google Sheets API Terhubung</div>
          <p>URL ini adalah <strong>Layanan Backend (Penghubung Google Sheets)</strong>.</p>
          <hr style="border:0; border-top:1px solid #e2e8f0; margin:20px 0;">
          <p style="text-align:left; font-weight:bold; color:#0f172a; margin-bottom:6px;">Langkah Membuka Aplikasi Utama:</p>
          <ol>
            <li>Buka file <strong>index.html</strong> (file <code>aplikasi_bank_sa....html</code> yang terunduh di folder Downloads Anda).</li>
            <li>Klik tombol <strong>"Setup Spreadsheet"</strong> di pojok kanan atas aplikasi.</li>
            <li>Tempelkan URL Web App ini ke dalam aplikasi.</li>
          </ol>
        </div>
      </body>
      </html>
    `;

    return HtmlService.createHtmlOutput(htmlOutput)
      .setTitle("API Bank Sampah Sekolah")
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);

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
// ... existing code ...
```

```markdown:Pedoman Instalasi Google Apps Script:GUIDE.md
<!-- ... existing code ... -->
3. Klik tombol **Terapkan (Deploy)**.

4. Google akan meminta otorisasi akses (*Authorize access*):

   * Klik **Otorisasi akses**.

   * Pilih akun Google Anda.

   * Jika muncul peringatan *"Google hasn't verified this app" / "Google belum memverifikasi aplikasi ini"*, klik **Advanced (Lanjutan)** di bagian kiri bawah.

   * Klik **Go to Bank Sampah (unsafe) / Lanjutkan**.

   * Klik **Allow / Izinkan**.

5. Setelah berhasil, Anda akan mendapatkan **URL Aplikasi Web (Web App URL)**. Salin URL tersebut (Format: `https://script.google.com/macros/s/AKfycb.../exec`).

## ⚠️ Mengatasi Error "Maaf, saat ini tidak dapat membuka file"

Jika saat membuka URL di browser Anda menemui pesan error Drive tersebut, ikuti 3 langkah berikut:

1. **Update Deploy Baru**:
   * Di Apps Script, klik **Deploy** $\rightarrow$ **Penerapan Baru (New deployment)**.
   * Pastikan *Who has access* diatur ke **Anyone (Siapa Saja)**.
   * Klik **Deploy** dan salin URL baru yang didapatkan.

2. **Gunakan Mode Incognito / Tab Penyamaran**:
   * Buka tab baru di Chrome dengan **`Ctrl + Shift + N`** (Incognito Window).
   * Tempelkan URL Web App di sana. Mengapa? Karena Google Chrome yang terhubung ke banyak akun Google (*multi-login*) sering memblokir domain `script.googleusercontent.com`.

3. **Langsung Tempelkan ke Aplikasi (`index.html`)**:
   * Anda tidak perlu membuka URL Web App tersebut langsung di tab utama browser.
   * Cukup salin URL Apps Script tersebut, lalu buka file **`index.html`** aplikasi Bank Sampah.
   * Klik tombol **Setup Spreadsheet** di pojok kanan atas dan tempelkan URL-nya di sana.

## 🔗 Langkah 4: Menghubungkan URL ke Aplikasi Bank Sampah
<!-- ... existing code ... -->
```

### Langkah Selanjutnya:
1. Salin kode `code.gs` terbaru di atas ke editor Apps Script Anda.
2. Di Apps Script, buat deployment baru: **Deploy** $\rightarrow$ **New Deployment** $\rightarrow$ Pastikan *Who has access* diset **Anyone** (Siapa saja).
3. **Penting:** Salin URL Web App yang dihasilkan lalu tempelkan langsung ke tombol **"Setup Spreadsheet"** pada aplikasi `index.html`. 
4. Jika Anda ingin menguji URL-nya di browser, buka di jendela **Incognito (Ctrl+Shift+N)** agar tidak terbentur konflik multi-akun Google Chrome.