import missingScopes from "../../src/scopes/missing.mjs";

test("reports the required scope that is missing", () => {
  expect(missingScopes("zones", "list", [])).toEqual(["zone.read"]);
});
