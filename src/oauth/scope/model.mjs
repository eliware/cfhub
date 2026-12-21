import { REQUIRED_OAUTH_SCOPES } from "./required.mjs";
import { scopeCategories } from "./catalog.mjs";
import oauthScopeModules from "./modules.mjs";
export default function createOAuthScopeModel() {
  return {
    categories: scopeCategories,
    modules: oauthScopeModules(),
    requiredScopes: REQUIRED_OAUTH_SCOPES,
  };
}
