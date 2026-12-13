import writeCredential from "../../../src/identity/store/write.mjs";

test("writes a credential through file storage when keychain is absent", async () => {
  const fsImpl = {
    mkdirSync() {},
    existsSync: () => false,
    writeFileSync() {},
  };
  await expect(
    writeCredential("work", { token: "x" }, async () => null, fsImpl, "test-home"),
  ).resolves.toBe(true);
});
