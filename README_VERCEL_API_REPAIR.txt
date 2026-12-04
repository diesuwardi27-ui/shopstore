DEVKYYY STORE — VERCEL KIPAY API REPAIR

PERBAIKAN:
- Ditambahkan vercel.json untuk mendaftarkan api/**/*.js sebagai Vercel Node Functions.
- Ditambahkan GET /api/health untuk memastikan function ter-deploy dan memeriksa status keberadaan environment variable tanpa menampilkan nilainya.
- Ditambahkan log diagnostik pada api/create-payment.js.
- Kesalahan tak terduga pada create-payment sekarang mengembalikan JSON HTTP 500.
- Keranjang dipulihkan jika invoice gagal dibuat.

CARA DEPLOY:
1. Ekstrak ZIP ini.
2. Upload SELURUH ISI folder ke root repository GitHub (vercel.json, index.html, app.js, dan folder api harus sejajar).
3. Di Vercel > Project > Settings > General:
   - Root Directory: folder yang berisi index.html dan vercel.json.
   - Framework Preset: Other.
   - Build Command: kosong.
   - Output Directory: kosong.
4. Deploy ulang (Redeploy) deployment Production.
5. Buka https://DOMAIN-VERCEL-KAMU/api/health
   Hasil yang diharapkan: JSON dengan "ok": true.
6. Periksa "kipayKeyConfigured". Jika false, isi KIPAY_API_KEY di Settings > Environment Variables untuk Production, lalu Redeploy.
7. Setelah /api/health berhasil, coba checkout. Buka Runtime Logs dan filter function /api/create-payment.

CATATAN PENTING:
- File ini tidak mengubah Firebase Web config atau Firestore rules.
- Jangan menaruh API key atau Firebase service account JSON di file frontend/GitHub.
- Jika /api/health berhasil tetapi invoice tetap gagal, periksa log create-payment untuk status dari Kipay. Kode ini tetap menggunakan endpoint Direct API yang sudah ada di arsip; kecocokan endpoint/format respons Kipay perlu dikonfirmasi dari dokumentasi/akun Kipay.
- Jangan menganggap pembayaran berhasil sebelum QR invoice muncul dan status transaksi terkonfirmasi.
