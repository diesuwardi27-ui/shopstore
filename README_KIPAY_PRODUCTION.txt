DEVKYYY STORE — KIPAY DIRECT API (VERCEL)

Endpoint Vercel:
- api/create-payment.js : POST /api/create-payment
- api/payment-status.js : GET /api/payment-status?trx_id=...
- api/kipay-webhook.js : POST /api/kipay-webhook

Environment Variables di Vercel > Project Settings > Environment Variables:
1. KIPAY_API_KEY = API key Direct API dari dashboard Kipay.
2. KIPAY_WEBHOOK_SECRET = secret webhook dari dashboard Kipay.
3. FIREBASE_SERVICE_ACCOUNT_JSON = seluruh JSON service account Firebase Admin dalam satu value.

Jangan simpan API key atau private key Firebase di file frontend, ZIP publik, atau Git.
Baca README_VERCEL_KIPAY.txt untuk panduan deploy lengkap.
