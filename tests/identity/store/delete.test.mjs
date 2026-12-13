import deleteCredential from "../../../src/identity/store/delete.mjs";

test("returns false when both credential stores are empty", async () => {
  await expect(
    deleteCredential("work", async () => null, { existsSync: () => false }, "test-home"),
  ).resolves.toBe(false);
});
