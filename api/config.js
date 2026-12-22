const { verifySessionRequest } = require("./_lib/auth");

module.exports = function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const session = verifySessionRequest(req);
  return res.status(200).json({
    clientId: process.env.GOOGLE_CLIENT_ID || "",
    authenticated: Boolean(session),
    email: session ? session.email : null
  });
};
