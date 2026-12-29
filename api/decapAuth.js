const { app } = require("@azure/functions");

// Sign-in endpoints for the CMS at /admin/. The logic is in decapOAuth.mjs.
const oauth = import("./decapOAuth.mjs");

app.http("decap-auth", {
  methods: ["GET"],
  authLevel: "anonymous",
  route: "decap-auth",
  async handler(request) {
    const { startLogin } = await oauth;
    return startLogin({
      clientId: process.env.GITHUB_OAUTH_CLIENT_ID,
      scope: new URL(request.url).searchParams.get("scope"),
    });
  },
});

app.http("decap-callback", {
  methods: ["GET"],
  authLevel: "anonymous",
  route: "decap-callback",
  async handler(request, context) {
    const { finishLogin } = await oauth;
    return finishLogin({
      query: new URL(request.url).searchParams,
      cookieHeader: request.headers.get("cookie"),
      clientId: process.env.GITHUB_OAUTH_CLIENT_ID,
      clientSecret: process.env.GITHUB_OAUTH_CLIENT_SECRET,
      logError: (message) => context.error(message),
    });
  },
});
