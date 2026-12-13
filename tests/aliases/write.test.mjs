import writeAliases from "../../src/aliases/write.mjs";

test("writes aliases after creating a private directory", () => {
  const calls = [];
  const fsImpl = {
    mkdirSync: (...args) => calls.push(["mkdir", ...args]),
    writeFileSync: (...args) => calls.push(["write", ...args]),
    chmodSync: (...args) => calls.push(["chmod", ...args]),
    renameSync: (...args) => calls.push(["rename", ...args]),
  };
  writeAliases({ zones: "zone list" }, "test-home", fsImpl);
  expect(calls[0]).toEqual(["mkdir", "test-home/.config/cfhub", { recursive: true, mode: 0o700 }]);
  expect(
    calls.some(
      ([kind, , file]) => kind === "rename" && file === "test-home/.config/cfhub/aliases.json",
    ),
  ).toBe(true);
});
