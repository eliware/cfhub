import writeKeychainCredential from "../../../src/identity/keychain/write.mjs";

test("returns false when the keychain adapter is unavailable", async () => {
  await expect(writeKeychainCredential("work", {}, async () => null)).resolves.toBe(false);
});
