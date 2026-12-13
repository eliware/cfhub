import writeCredentialFile from "../../../src/identity/files/write.mjs";

test("writes credential files", () => {
  const writes = [];
  const fsImpl = {
    mkdirSync() {},
    existsSync: () => false,
    writeFileSync: (file, value) => writes.push([file, value]),
  };
  expect(writeCredentialFile("work", { token: "x" }, fsImpl, "test-home")).toBe(true);
  expect(writes[0][0]).toContain("credentials.json");
});
