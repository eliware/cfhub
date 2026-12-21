import { jest } from "@jest/globals";
import validateInstalledExtension from "../../../../src/handlers/extension/installed/validation.mjs";

function context(manifest) {
  return {
    destination: "/extensions/demo",
    name: "demo",
    fsImpl: {
      readFileSync: () => JSON.stringify(manifest),
      lstatSync: () => ({ isSymbolicLink: () => false, isFile: () => true }),
    },
    fail: jest.fn(),
  };
}

test("accepts a matching manifest and command files", () => {
  const input = context({ name: "demo", version: "1.0.0", commands: { run: "run.mjs" } });
  expect(validateInstalledExtension(input)).toBe(true);
  expect(input.fail).not.toHaveBeenCalled();
});

test("rejects invalid manifests and missing command files", () => {
  const invalid = context({});
  expect(validateInstalledExtension(invalid)).toBe(false);
  expect(invalid.fail).toHaveBeenCalledWith("Invalid cfhub extension manifest");
  const mismatch = context({ name: "other", version: "1.0.0", commands: {} });
  expect(validateInstalledExtension(mismatch)).toBe(false);
  const missing = context({ name: "demo", version: "1.0.0", commands: { run: "run.mjs" } });
  missing.fsImpl.lstatSync = () => {
    throw new Error("missing");
  };
  expect(validateInstalledExtension(missing)).toBe(false);
  expect(missing.fail).toHaveBeenCalledWith("Invalid installed cfhub extension");
});
