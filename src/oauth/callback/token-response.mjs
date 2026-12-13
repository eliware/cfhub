const htmlContentType = `text/html${String.fromCharCode(59)} charset=utf-8`;
export default function writeOAuthTokenSuccess(response, page) {
  response.writeHead(200, { "content-type": htmlContentType });
  response.end(page);
}
export { default as writeOAuthTokenFailure } from "./token-response/failure.mjs";
