const htmlContentType = `text/html${String.fromCharCode(59)} charset=utf-8`;

export default function writeOAuthFailurePage(response, page) {
  response.writeHead(400, { "content-type": htmlContentType });
  response.end(page);
}
