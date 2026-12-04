DEVKYYY STORE — VERCEL + KIPAY DIRECT API

YANG DIGANTI
- Backend Netlify Functions diganti menjadi Vercel Functions di folder api/.
- Frontend app.js memanggil /api/create-payment dan /api/payment-status.

YANG TIDAK DIGANTI
- firebase-config.js (Firebase Web App config tetap).
- firebase-app.js, Firestore, Authentication, firestore.rules, tampilan, katalog, voucher, dashboard, dan Tawk.to.

ROUTE VERCEL
- api/create-payment.js  -> POST /api/create-payment
- api/payment-status.js  -> GET /api/payment-status?trx_id=...
- api/kipay-webhook.js   -> POST /api/kipay-webhook

DEPLOY
1. Upload seluruh isi folder project ini ke repository GitHub (index.html harus di root repository).
2. Di Vercel pilih Add New > Project, import repository tersebut.
3. Framework Preset: Other. Root Directory: ./ (folder utama yang berisi index.html dan api/). Build Command kosong; Output Directory kosong.
4. Deploy.
5. Vercel > Project > Settings > Environment Variables, tambahkan:
   KIPAY_API_KEY = API key Direct API Kipay
   KIPAY_WEBHOOK_SECRET = secret webhook Kipay
   FIREBASE_SERVICE_ACCOUNT_JSON = isi lengkap JSON service account Firebase Admin dalam satu value
6. Aktifkan untuk Production (dan Preview bila diperlukan), Save, lalu Redeploy.

FIREBASE
- Tidak perlu mengganti firebase-config.js atau mengubah Firebase Web App config.
- FIREBASE_SERVICE_ACCOUNT_JSON hanya kredensial server-side untuk webhook agar dapat memperbarui dokumen orders di Firestore. Buat dari Firebase Console > Project settings > Service accounts > Generate new private key.
- Pastikan service account berasal dari project yang sama dan memiliki akses Firestore.
- Jangan unggah JSON service account ke GitHub, jangan taruh rahasia di HTML/JS frontend, dan jangan kirim private key ke chat.

WEBHOOK KIPAY
Set URL webhook di dashboard Kipay menjadi:
https://DOMAIN-VERCEL-KAMU/api/kipay-webhook
Pastikan event transaction.paid dan transaction.expired aktif dan secret-nya sama dengan KIPAY_WEBHOOK_SECRET.

CATATAN
- API key harus API key Direct API Kipay, bukan SNAP credential.
- Kode ini belum membuktikan transaksi produksi berhasil. Setelah konfigurasi, uji nominal kecil: invoice QR harus muncul, status transaksi harus terbaca, dan webhook harus mengubah status pesanan di Firestore.
- Jika Kipay mengembalikan format respons berbeda dari trx_id/qr_payload/qr_url, perlu dicocokkan dengan respons API aktual dari akun Kipay.
