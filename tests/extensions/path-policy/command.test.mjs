import path from "node:path";
import isSafeExtensionCommandPath from "../../../src/extensions/path-policy/command.mjs";

test.each([
  ["commands/run.mjs", true],
  [null, false],
  [" ", false],
  [path.resolve("run.mjs"), false],
  ["../run.mjs", false],
  ["commands\\..\\run.mjs", false],
])("checks extension command path %s", (commandPath, expected) => {
  expect(isSafeExtensionCommandPath(commandPath)).toBe(expected);
});
