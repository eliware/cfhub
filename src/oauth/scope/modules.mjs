import moduleCatalog from "../../../data/cloudflare-oauth-modules.json" with { type: "json" };

export default function oauthScopeModules() {
  return moduleCatalog.modules;
}
