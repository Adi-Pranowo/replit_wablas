# 📲 Wablas Proxy Server (for Replit)

Proxy sederhana untuk mengatasi batasan IP address pada Wablas API. Cocok digunakan bersama Google Apps Script untuk otomatisasi WhatsApp.

## 🔧 Fitur
- Endpoint proxy `/send` untuk meneruskan pesan WhatsApp ke Wablas
- Menghindari batasan IP statis Google Apps Script
- Mudah di-deploy di Replit

## 🚀 Cara Deploy di Replit
1. Buka [https://replit.com](https://replit.com)
2. Klik **Create Repl** > pilih **Node.js**
3. Upload semua file dari repo ini
4. Buka Shell dan jalankan:
   ```
   npm install
   npm start
   ```
5. Gunakan URL publik Replit kamu di Google Apps Script

## 🔗 Endpoint
- `POST /send`  
   Payload:
   ```json
   {
     "phone": "628xxxxxx",
     "message": "Isi pesan"
   }
   ```

## 📌 Konfigurasi
Edit file `index.js` untuk mengganti:
- `WABLAS_TOKEN`
- `WABLAS_SECRET`
- `WABLAS_URL`

## 📄 Lisensi
MIT
