import missingApiPermissions from "../../src/api-permissions/missing.mjs";

test("reports missing Cloudflare permissions", () => {
  expect(missingApiPermissions("dns-records", "create", ["DNS Read"])).toEqual(["DNS Write"]);
});
