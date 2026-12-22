const {
  verifySessionRequest,
  getGitHubConfig,
  ghApi,
  isAllowedRepoPath
} = require("./_lib/auth");

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const session = verifySessionRequest(req);
  if (!session) {
    return res.status(401).json({ error: "Access prohibited." });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
    const { path: repoPath, contentBase64, message } = body;

    if (!isAllowedRepoPath(repoPath)) {
      return res.status(400).json({ error: `Path not permitted: ${repoPath}` });
    }
    if (!contentBase64 || typeof contentBase64 !== "string") {
      return res.status(400).json({ error: "Missing file content." });
    }

    const cfg = getGitHubConfig();
    const encoded = repoPath.split("/").map(encodeURIComponent).join("/");

    let sha = null;
    try {
      const existing = await ghApi(`contents/${encoded}?ref=${encodeURIComponent(cfg.branch)}`);
      sha = existing.sha || null;
    } catch (err) {
      if (!String(err.message).toLowerCase().includes("not found")) throw err;
    }

    const payload = {
      message: message || `Update ${repoPath}`,
      content: contentBase64,
      branch: cfg.branch
    };
    if (sha) payload.sha = sha;

    await ghApi(`contents/${encoded}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    return res.status(200).json({ ok: true, path: repoPath });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Publish failed." });
  }
};
