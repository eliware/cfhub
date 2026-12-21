import renderFailurePage from "../failure/render.mjs";
import writeOAuthFailurePage from "./response/failure.mjs";

export default function sendOAuthCallbackFailure(response, { title, detail }) {
  writeOAuthFailurePage(response, renderFailurePage({ title, detail }));
}
export { default as callbackStateError } from "./response/state.mjs";
export { default as callbackProviderError } from "./response/provider.mjs";
export { default as callbackCodeError } from "./response/code.mjs";
