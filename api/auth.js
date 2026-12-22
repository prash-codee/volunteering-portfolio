const {
  getAllowedEmail,
  verifyGoogleIdToken,
  createSessionToken,
  makeSessionCookie,
  clearSessionCookie
} = require("./_lib/auth");

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method === "DELETE") {
    res.setHeader("Set-Cookie", clearSessionCookie());
    return res.status(200).json({ ok: true });
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
    const user = await verifyGoogleIdToken(body.credential);
    const allowed = getAllowedEmail();

    if (user.email !== allowed) {
      res.setHeader("Set-Cookie", clearSessionCookie());
      return res.status(403).json({
        error: "Access prohibited. Only the authorized owner account can sign in."
      });
    }

    const token = createSessionToken(user.email);
    res.setHeader("Set-Cookie", makeSessionCookie(token));
    return res.status(200).json({ ok: true, email: user.email, name: user.name });
  } catch (err) {
    return res.status(401).json({
      error: err.message || "Sign-in verification failed."
    });
  }
};
