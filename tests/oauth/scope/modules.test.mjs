import oauthScopeModules from "../../../src/oauth/scope/modules.mjs";
import catalog from "../../../data/cloudflare-oauth-modules.json" with { type: "json" };

test("loads the OAuth module catalog", () => {
  expect(oauthScopeModules()).toEqual(catalog.modules);
});
