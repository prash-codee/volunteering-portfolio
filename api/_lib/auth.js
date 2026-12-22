const crypto = require("crypto");

const COOKIE_NAME = "pk_admin_session";
const SESSION_TTL_SECONDS = 12 * 60 * 60; // 12 hours

function getAllowedEmail() {
  return String(process.env.ADMIN_EMAIL || "pandaprasad2007@gmail.com")
    .trim()
    .toLowerCase();
}

function getSessionSecret() {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error("Server misconfigured: SESSION_SECRET env var must be at least 16 characters.");
  }
  return secret;
}

function base64UrlEncode(input) {
  return Buffer.from(input)
    .toString("base64")
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replace(/=+$/, "");
}

function base64UrlDecode(input) {
  const padded = input.replaceAll("-", "+").replaceAll("_", "/");
  const padLen = (4 - (padded.length % 4)) % 4;
  return Buffer.from(padded + "=".repeat(padLen), "base64").toString("utf8");
}

function hmacSign(payloadB64) {
  return crypto
    .createHmac("sha256", getSessionSecret())
    .update(payloadB64)
    .digest("base64")
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replace(/=+$/, "");
}

function createSessionToken(email) {
  const payload = {
    email: String(email).toLowerCase(),
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS
  };
  const payloadB64 = base64UrlEncode(JSON.stringify(payload));
  const sig = hmacSign(payloadB64);
  return `${payloadB64}.${sig}`;
}

function parseCookies(cookieHeader) {
  const out = {};
  if (!cookieHeader) return out;
  cookieHeader.split(";").forEach((part) => {
    const idx = part.indexOf("=");
    if (idx === -1) return;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    out[key] = decodeURIComponent(val);
  });
  return out;
}

function verifySessionRequest(req) {
  try {
    const cookies = parseCookies(req.headers.cookie || "");
    const token = cookies[COOKIE_NAME];
    if (!token || !token.includes(".")) return null;

    const [payloadB64, sig] = token.split(".");
    const expectedSig = hmacSign(payloadB64);

    const a = Buffer.from(sig || "");
    const b = Buffer.from(expectedSig);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;

    const payload = JSON.parse(base64UrlDecode(payloadB64));
    if (!payload || !payload.email || !payload.exp) return null;
    if (payload.exp < Math.floor(Date.now() / 1000)) return null;
    if (String(payload.email).toLowerCase() !== getAllowedEmail()) return null;

    return payload;
  } catch {
    return null;
  }
}

function makeSessionCookie(token) {
  return `${COOKIE_NAME}=${encodeURIComponent(token)}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=${SESSION_TTL_SECONDS}`;
}

function clearSessionCookie() {
  return `${COOKIE_NAME}=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0`;
}

async function verifyGoogleIdToken(idToken) {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  if (!clientId) {
    throw new Error("Server misconfigured: GOOGLE_CLIENT_ID env var is missing.");
  }
  if (!idToken || typeof idToken !== "string") {
    throw new Error("Missing Google credential.");
  }

  const res = await fetch(
    `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(idToken)}`
  );
  if (!res.ok) {
    throw new Error("Invalid Google sign-in token.");
  }

  const info = await res.json();
  const validIss = info.iss === "https://accounts.google.com" || info.iss === "accounts.google.com";
  if (!validIss) throw new Error("Untrusted token issuer.");
  if (info.aud !== clientId) throw new Error("Token audience mismatch.");
  if (String(info.email_verified) !== "true") throw new Error("Google email is not verified.");

  const exp = Number(info.exp || 0);
  if (exp < Math.floor(Date.now() / 1000)) throw new Error("Google token expired.");

  return {
    email: String(info.email || "").trim().toLowerCase(),
    name: info.name || "",
    picture: info.picture || ""
  };
}

function getGitHubConfig() {
  const owner = process.env.GITHUB_OWNER || "prash-codee";
  const repo = process.env.GITHUB_REPO || "volunteering-portfolio";
  const branch = process.env.GITHUB_BRANCH || "main";
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    throw new Error("Server misconfigured: GITHUB_TOKEN env var is missing.");
  }
  return { owner, repo, branch, token };
}

async function ghApi(path, options = {}) {
  const cfg = getGitHubConfig();
  const res = await fetch(
    `https://api.github.com/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}/${path}`,
    {
      ...options,
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${cfg.token}`,
        "X-GitHub-Api-Version": "2022-11-28",
        ...(options.headers || {})
      }
    }
  );
  if (!res.ok) {
    let msg = `${res.status} ${res.statusText}`;
    try {
      const err = await res.json();
      if (err.message) msg = err.message;
    } catch {
      // ignore
    }
    throw new Error(msg);
  }
  return res.json();
}

function isAllowedRepoPath(repoPath) {
  if (!repoPath || typeof repoPath !== "string") return false;
  if (repoPath.includes("..") || repoPath.startsWith("/") || repoPath.includes("\\")) return false;
  if (repoPath === "js/data.js") return true;
  return /^(pics\/profile|pics\/events|pics\/certificates)\/[A-Za-z0-9._-]+$/.test(repoPath);
}

module.exports = {
  getAllowedEmail,
  createSessionToken,
  verifySessionRequest,
  makeSessionCookie,
  clearSessionCookie,
  verifyGoogleIdToken,
  getGitHubConfig,
  ghApi,
  isAllowedRepoPath
};
