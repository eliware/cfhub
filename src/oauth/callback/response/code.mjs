import sendOAuthCallbackFailure from "../response.mjs";

export default function callbackCodeError(response) {
  sendOAuthCallbackFailure(response, {
    title: "Authorization code missing",
    detail: "Cloudflare did not return an authorization code. Start a new login from cfhub.",
  });
  return new Error("Cloudflare authorization did not return an authorization code");
}
