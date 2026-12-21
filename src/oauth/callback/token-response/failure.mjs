import writeOAuthFailurePage from "../response/failure.mjs";
const failurePage =
  "<!doctype html><title>cfhub authorization failed</title><p>Cloudflare authorization could not be completed. You may close this window and try again.</p>";

export default function writeOAuthTokenFailure(response) {
  writeOAuthFailurePage(response, failurePage);
}
