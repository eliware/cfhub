import loadOAuthAccountData from "./account/data.mjs";
import selectOAuthModules, { moduleCatalog } from "./module-catalog.mjs";

export { default as copyrightYear } from "./page-metadata.mjs";
export { REQUIRED_OAUTH_SCOPES } from "./scope/required.mjs";
export default async function collectOAuthSummary({ accessToken, account, scopes, fetchImpl }) {
  const enabled = selectOAuthModules(moduleCatalog.modules, scopes);
  const data = await loadOAuthAccountData({ enabled, accessToken, fetchImpl });
  return { enabled, ...data, account };
}
