const fs = require("fs");
const path = require("path");
const { verifySessionRequest } = require("./_lib/auth");

module.exports = function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  const session = verifySessionRequest(req);
  if (!session) {
    res.status(401).setHeader("Content-Type", "text/html; charset=utf-8");
    return res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Access Prohibited</title>
  <style>
    body { margin:0; min-height:100vh; display:grid; place-items:center; background:#0f1218; color:#f3f5f8; font-family:system-ui,sans-serif; padding:24px; }
    .box { max-width:420px; text-align:center; background:#181d27; border:1px solid rgba(239,68,68,0.45); border-radius:18px; padding:32px; }
    h1 { margin:0 0 8px; color:#f87171; font-size:1.5rem; }
    p { margin:0 0 20px; color:#a6b0c0; line-height:1.55; }
    a { display:inline-block; padding:10px 20px; border-radius:999px; background:#f0a22d; color:#12151c; font-weight:700; text-decoration:none; }
  </style>
</head>
<body>
  <div class="box">
    <h1>Access Prohibited</h1>
    <p>Please sign in with the authorized Google account to open the portfolio editor.</p>
    <a href="/admin.html">Go to Sign In</a>
  </div>
</body>
</html>`);
  }

  try {
    const filePath = path.join(process.cwd(), "private", "editor.html");
    const html = fs.readFileSync(filePath, "utf8");
    res.status(200).setHeader("Content-Type", "text/html; charset=utf-8");
    return res.send(html);
  } catch (err) {
    return res.status(500).json({ error: "Could not load editor template." });
  }
};
