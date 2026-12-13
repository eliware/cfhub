import readKeychainCredential from "../../../src/identity/keychain/read.mjs";

test("returns no keychain credential when the adapter is unavailable", async () => {
  await expect(readKeychainCredential("work", async () => null)).resolves.toBeNull();
});
