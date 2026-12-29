import { test } from "node:test";
import assert from "node:assert/strict";
import { finishLogin, startLogin, STATE_COOKIE } from "../api/decapOAuth.mjs";

const clientId = "client-123";
const clientSecret = "secret-456";
const state = "a".repeat(64);
const cookieHeader = `other=1; ${STATE_COOKIE}=${state}`;

/** Fake GitHub token endpoint that records what it was sent. */
function fakeGitHub(responseBody, status = 200) {
  const calls = [];
  const fetchImpl = async (url, init) => {
    calls.push({ url, body: JSON.parse(init.body) });
    return new Response(JSON.stringify(responseBody), { status, headers: { "Content-Type": "application/json" } });
  };
  return { calls, fetchImpl };
}

const finish = (params, options = {}) =>
  finishLogin({ query: new URLSearchParams(params), cookieHeader, clientId, clientSecret, nonce: "n0nce", ...options });

test("start: redirects to GitHub with the state also stored in a cookie", () => {
  const result = startLogin({ clientId, scope: "repo", state });
  assert.equal(result.status, 302);
  const location = new URL(result.headers.Location);
  assert.equal(location.origin + location.pathname, "https://github.com/login/oauth/authorize");
  assert.equal(location.searchParams.get("client_id"), clientId);
  assert.equal(location.searchParams.get("scope"), "repo");
  assert.equal(location.searchParams.get("state"), state);
  assert.match(result.headers["Set-Cookie"], new RegExp(`^${STATE_COOKIE}=${state};.*HttpOnly; Secure; SameSite=Lax`));
});

test("start: picks a fresh random state each time and ignores unknown scopes", () => {
  const first = new URL(startLogin({ clientId, scope: "admin:org" }).headers.Location);
  const second = new URL(startLogin({ clientId, scope: null }).headers.Location);
  assert.equal(first.searchParams.get("scope"), "repo");
  assert.match(first.searchParams.get("state"), /^[0-9a-f]{64}$/);
  assert.notEqual(first.searchParams.get("state"), second.searchParams.get("state"));
});

test("start: explains the missing setting instead of redirecting", () => {
  const result = startLogin({ clientId: undefined, scope: "repo" });
  assert.equal(result.status, 503);
  assert.match(result.body, /GITHUB_OAUTH_CLIENT_ID/);
});

test("callback: swaps the code for a token and hands it to the CMS window", async () => {
  const github = fakeGitHub({ access_token: "gho_token", token_type: "bearer" });
  const result = await finish({ code: "the-code", state }, { fetchImpl: github.fetchImpl });
  assert.deepEqual(github.calls[0].body, { client_id: clientId, client_secret: clientSecret, code: "the-code" });
  assert.equal(result.status, 200);
  assert.match(result.body, /authorization:github:success:\{\\"token\\":\\"gho_token\\",\\"provider\\":\\"github\\"\}/);
  // The page only talks to its own origin, and only runs its own script.
  assert.match(result.body, /event\.origin !== window\.location\.origin/);
  assert.match(result.body, /<script nonce="n0nce">/);
  assert.match(result.headers["Content-Security-Policy"], /script-src 'nonce-n0nce'/);
  assert.equal(result.headers["Cache-Control"], "no-store");
  assert.match(result.headers["Set-Cookie"], new RegExp(`^${STATE_COOKIE}=; Max-Age=0`));
});

test("callback: rejects a state that doesn't match the cookie, without calling GitHub", async () => {
  const github = fakeGitHub({ access_token: "gho_token" });
  for (const [label, params, cookie] of [
    ["wrong state", { code: "c", state: "b".repeat(64) }, cookieHeader],
    ["missing state", { code: "c" }, cookieHeader],
    ["missing cookie", { code: "c", state }, null],
  ]) {
    const result = await finish(params, { fetchImpl: github.fetchImpl, cookieHeader: cookie });
    assert.match(result.body, /authorization:github:error:/, label);
    assert.doesNotMatch(result.body, /gho_token/, label);
  }
  assert.equal(github.calls.length, 0);
});

test("callback: reports a cancelled sign-in and a GitHub error without leaking details", async () => {
  const cancelled = await finish({ error: "access_denied", state });
  assert.match(cancelled.body, /authorization:github:error:.*cancelled/);

  const errors = [];
  const github = fakeGitHub({ error: "bad_verification_code" });
  const failed = await finish({ code: "expired", state }, { fetchImpl: github.fetchImpl, logError: (m) => errors.push(m) });
  assert.match(failed.body, /authorization:github:error:/);
  assert.deepEqual(errors, ["GitHub token exchange failed: bad_verification_code"]);
  assert.ok(!errors[0].includes("expired") && !errors[0].includes(clientSecret));
});

test("callback: a token can't break out of the script tag", async () => {
  const github = fakeGitHub({ access_token: "</script><script>alert(1)</script>" });
  const result = await finish({ code: "c", state }, { fetchImpl: github.fetchImpl });
  const script = result.body.slice(result.body.indexOf("<script nonce"));
  assert.equal(script.match(/<\/script>/g).length, 1);
  assert.match(result.body, /\\u003c\/script>/);
});

test("callback: explains missing settings", async () => {
  const result = await finish({ code: "c", state }, { clientSecret: undefined });
  assert.match(result.body, /isn't set up yet/);
});
