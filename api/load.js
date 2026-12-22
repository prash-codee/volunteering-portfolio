const { verifySessionRequest, getGitHubConfig, ghApi } = require("./_lib/auth");

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const session = verifySessionRequest(req);
  if (!session) {
    return res.status(401).json({ error: "Access prohibited." });
  }

  try {
    const cfg = getGitHubConfig();
    const file = await ghApi(`contents/js/data.js?ref=${encodeURIComponent(cfg.branch)}`);
    const code = Buffer.from(file.content.replace(/\s+/g, ""), "base64").toString("utf8");
    const match = code.match(/window\.PORTFOLIO_DATA\s*=\s*([\s\S]*?);\s*$/);
    if (!match) {
      return res.status(500).json({ error: "Could not parse PORTFOLIO_DATA from js/data.js." });
    }

    let parsed;
    try {
      parsed = JSON.parse(match[1]);
    } catch {
      parsed = new Function(`return (${match[1]});`)();
    }

    return res.status(200).json({ ok: true, data: parsed, email: session.email });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Failed to load data from GitHub." });
  }
};
