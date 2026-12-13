import deleteCredentialFile from "../../../src/identity/files/delete.mjs";

test("returns false when credential storage is absent", () => {
  expect(deleteCredentialFile("work", { existsSync: () => false }, "test-home")).toBe(false);
});
