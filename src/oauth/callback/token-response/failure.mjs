const htmlContentType = `text/html${String.fromCharCode(59)} charset=utf-8`;
const failurePage =
  "<!doctype html><title>cfhub authorization failed</title><p>Cloudflare authorization could not be completed. You may close this window and try again.</p>";

export default function writeOAuthTokenFailure(response) {
  response.writeHead(400, { "content-type": htmlContentType });
  response.end(failurePage);
}
