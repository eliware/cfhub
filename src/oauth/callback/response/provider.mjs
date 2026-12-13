import sendOAuthCallbackFailure from "../response.mjs";

export default function callbackProviderError(response, error, detail) {
  sendOAuthCallbackFailure(response, {
    title: error === "access_denied" ? "Authorization cancelled" : "Authorization failed",
    detail: detail || "The authorization request was not completed.",
  });
  return new Error(`Cloudflare authorization failed: ${error}`);
}
