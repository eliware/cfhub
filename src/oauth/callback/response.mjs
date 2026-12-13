import renderFailurePage from "../failure/render.mjs";

const htmlContentType = `text/html${String.fromCharCode(59)} charset=utf-8`;

export default function sendOAuthCallbackFailure(response, { title, detail }) {
  response.writeHead(400, { "content-type": htmlContentType });
  response.end(renderFailurePage({ title, detail }));
}
export { default as callbackStateError } from "./response/state.mjs";
export { default as callbackProviderError } from "./response/provider.mjs";
export { default as callbackCodeError } from "./response/code.mjs";
