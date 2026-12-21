import inspectInstalledExtension from "../../../../src/handlers/extension/installed/check.mjs";

test.each([
  [true, "link"],
  [false, "installed"],
])("classifies a destination with symbolic link status %s", (link, expected) => {
  expect(
    inspectInstalledExtension("demo", {
      lstatSync: () => ({ isSymbolicLink: () => link }),
    }),
  ).toBe(expected);
});

test("distinguishes missing destinations from filesystem errors", () => {
  const missing = Object.assign(new Error("missing"), { code: "ENOENT" });
  expect(
    inspectInstalledExtension("demo", {
      lstatSync: () => {
        throw missing;
      },
    }),
  ).toBe("missing");
  const denied = Object.assign(new Error("denied"), { code: "EACCES" });
  expect(() =>
    inspectInstalledExtension("demo", {
      lstatSync: () => {
        throw denied;
      },
    }),
  ).toThrow(denied);
});
