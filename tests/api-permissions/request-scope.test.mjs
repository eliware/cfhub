import apiRequestScope from "../../src/api-permissions/request-scope.mjs";

test("maps request paths to scopes and rejects unknown paths", () => {
  expect(apiRequestScope("/zones/z/dns_records", "POST", false)).toBe("dns.write");
  expect(apiRequestScope("/zones/z/dns_records", "POST", true)).toBe("dns.read");
  expect(apiRequestScope("/unknown", "GET", false)).toBeNull();
});
