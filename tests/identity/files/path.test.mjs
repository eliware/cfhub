import credentialsPath from "../../../src/identity/files/path.mjs";

test("builds the credential file path", () => {
  expect(credentialsPath("test-home")).toContain("credentials.json");
});
