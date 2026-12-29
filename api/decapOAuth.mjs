/**
 * GitHub sign-in for the Decap CMS at /admin/. Decap opens /api/decap-auth in a popup,
 * GitHub sends the user back to /api/decap-callback, and the callback page passes the
 * token to the CMS window with postMessage. Plain JavaScript with no dependencies, so
 * the tests can run it without the Azure Functions runtime.
 *
 * Needs the app settings GITHUB_OAUTH_CLIENT_ID and GITHUB_OAUTH_CLIENT_SECRET from a
 * GitHub OAuth app whose callback URL is https://<site>/api/decap-callback.
 */
import { randomBytes, timingSafeEqual } from "node:crypto";

export const STATE_COOKIE = "decap_oauth_state";
const COOKIE_ATTRIBUTES = "Path=/api/decap-callback; HttpOnly; Secure; SameSite=Lax";
const ALLOWED_SCOPES = ["repo", "public_repo"];
const GITHUB_TIMEOUT_MS = 10_000;

/**
 * Starts sign-in: remembers a random state in a short-lived cookie and redirects to GitHub.
 * @param {{ clientId?: string, scope?: string | null, state?: string }} options
 */
export function startLogin({ clientId, scope, state = randomBytes(32).toString("hex") }) {
  if (!clientId) {
    return textResponse(503, "CMS sign-in isn't set up yet: the GITHUB_OAUTH_CLIENT_ID app setting is missing.");
  }
  const authorize = new URL("https://github.com/login/oauth/authorize");
  authorize.searchParams.set("client_id", clientId);
  authorize.searchParams.set("scope", ALLOWED_SCOPES.includes(scope ?? "") ? /** @type {string} */ (scope) : "repo");
  authorize.searchParams.set("state", state);
  return {
    status: 302,
    headers: {
      Location: authorize.toString(),
      "Set-Cookie": `${STATE_COOKIE}=${state}; Max-Age=600; ${COOKIE_ATTRIBUTES}`,
      "Cache-Control": "no-store",
    },
  };
}

/**
 * Finishes sign-in: checks the state, swaps the code for a token, and returns a page that
 * hands the result to the CMS window.
 * @param {object} options
 * @param {URLSearchParams} options.query
 * @param {string | null} options.cookieHeader
 * @param {string | undefined} options.clientId
 * @param {string | undefined} options.clientSecret
 * @param {typeof fetch} [options.fetchImpl]
 * @param {(message: string) => void} [options.logError] Never receives tokens or codes.
 * @param {string} [options.nonce]
 */
export async function finishLogin({
  query,
  cookieHeader,
  clientId,
  clientSecret,
  fetchImpl = fetch,
  logError = () => {},
  nonce = randomBytes(16).toString("base64"),
}) {
  const fail = (message) => resultPage(nonce, "error", { message }, message);

  if (!clientId || !clientSecret) {
    logError("GITHUB_OAUTH_CLIENT_ID or GITHUB_OAUTH_CLIENT_SECRET is not set.");
    return fail("CMS sign-in isn't set up yet. Ask your web team to finish the setup.");
  }
  if (query.get("error")) return fail("Sign-in was cancelled on GitHub.");

  const expected = readCookie(cookieHeader, STATE_COOKIE);
  const state = query.get("state") ?? "";
  if (!expected || !sameText(expected, state)) {
    return fail("This sign-in link has expired or didn't start here. Close this window and try again.");
  }
  const code = query.get("code");
  if (!code) return fail("GitHub didn't return a sign-in code. Close this window and try again.");

  let token;
  try {
    const response = await fetchImpl("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({ client_id: clientId, client_secret: clientSecret, code }),
      signal: AbortSignal.timeout(GITHUB_TIMEOUT_MS),
    });
    const data = await response.json();
    if (!response.ok || typeof data?.access_token !== "string") {
      throw new Error(typeof data?.error === "string" ? data.error : `HTTP ${response.status}`);
    }
    token = data.access_token;
  } catch (error) {
    logError(`GitHub token exchange failed: ${error instanceof Error ? error.message : "unknown error"}`);
    return fail("GitHub sign-in failed. Close this window and try again.");
  }
  return resultPage(nonce, "success", { token, provider: "github" }, "Signed in. You can close this window.");
}

function textResponse(status, text) {
  return { status, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }, body: text };
}

function readCookie(header, name) {
  for (const part of (header ?? "").split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === name) return rest.join("=");
  }
  return null;
}

function sameText(a, b) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

const escapeHtml = (text) =>
  text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/**
 * The page GitHub returns the user to. It follows Decap's popup handshake: announce
 * "authorizing:github" to the CMS window, wait for the CMS to answer, then send the result.
 * Both messages are limited to this site's own origin, so no other site can receive the token.
 */
function resultPage(nonce, outcome, payload, text) {
  const message = `authorization:github:${outcome}:${JSON.stringify(payload)}`;
  // A JSON string is a valid JavaScript string; escaping "<" keeps it from closing the script tag.
  const script = JSON.stringify(message).replace(/</g, "\\u003c");
  const body = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="robots" content="noindex"><title>CMS sign-in</title></head>
<body>
<p>${escapeHtml(text)}</p>
<script nonce="${nonce}">
(function () {
  var message = ${script};
  if (!window.opener) return;
  function receive(event) {
    if (event.origin !== window.location.origin || event.data !== "authorizing:github") return;
    window.removeEventListener("message", receive);
    window.opener.postMessage(message, event.origin);
  }
  window.addEventListener("message", receive);
  window.opener.postMessage("authorizing:github", window.location.origin);
})();
</script>
</body>
</html>`;
  return {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
      "Content-Security-Policy": `default-src 'none'; script-src 'nonce-${nonce}'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`,
      "Set-Cookie": `${STATE_COOKIE}=; Max-Age=0; ${COOKIE_ATTRIBUTES}`,
    },
    body,
  };
}
