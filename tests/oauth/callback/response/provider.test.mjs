import callbackProviderError from "../../../../src/oauth/callback/response/provider.mjs";
test("returns an authorization error", () => {
  const response = { writeHead() {}, end() {} };
  expect(callbackProviderError(response, "access_denied")).toBeInstanceOf(Error);
});
