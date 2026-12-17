import isSafeExtensionName from "../../../src/extensions/path-policy/name.mjs";

test.each([
  ["demo", true],
  [null, false],
  [".", false],
  ["..", false],
  ["a/b", false],
  ["a\\b", false],
])("checks extension name %s", (name, expected) => {
  expect(isSafeExtensionName(name)).toBe(expected);
});
