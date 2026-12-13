import deleteKeychainCredential from "../../../src/identity/keychain/delete.mjs";

test("returns false when the keychain adapter is unavailable", async () => {
  await expect(deleteKeychainCredential("work", async () => null)).resolves.toBe(false);
});
