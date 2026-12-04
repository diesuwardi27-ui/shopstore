// GET /api/health — deployment diagnostic; never exposes secrets.
module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET") return res.status(405).json({ ok: false, error: "Method Not Allowed" });
  return res.status(200).json({
    ok: true,
    service: "DEVKYYY STORE API",
    routes: {
      createPayment: "/api/create-payment",
      paymentStatus: "/api/payment-status",
      webhook: "/api/kipay-webhook"
    },
    kipayKeyConfigured: Boolean(process.env.KIPAY_API_KEY),
    firebaseAdminConfigured: Boolean(process.env.FIREBASE_SERVICE_ACCOUNT_JSON),
    webhookSecretConfigured: Boolean(process.env.KIPAY_WEBHOOK_SECRET)
  });
};
