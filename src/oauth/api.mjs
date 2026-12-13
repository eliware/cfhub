export { default as collectOAuthSummary } from "./pages.mjs";
export { default as copyrightYear } from "./page-metadata.mjs";
export { REQUIRED_OAUTH_SCOPES } from "./scope/required.mjs";
export { default as openBrowser } from "./browser.mjs";
export { DEFAULT_OAUTH_CLIENT_ID, default as revokeOAuth } from "./tokens.mjs";
export { default as refreshOAuth } from "./refresh.mjs";
export { DEFAULT_OAUTH_SCOPES } from "./scopes.mjs";
import { DEFAULT_WEB_PORT } from "../web/port.mjs";

export const DEFAULT_OAUTH_PORTS = Array.from(
  { length: 5 },
  (_, index) => DEFAULT_WEB_PORT + index,
);
