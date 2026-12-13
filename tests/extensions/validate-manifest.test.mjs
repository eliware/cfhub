import validate from "../../src/extensions/validate-manifest.mjs";
test("accepts a valid extension manifest", () =>
  expect(validate({ name: "demo", version: "1", commands: {} })).toBe(true));
