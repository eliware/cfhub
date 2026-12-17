import normalizeOptionValue from "../../../src/args/option-value/normalize.mjs";

test("normalizes explicit dry-run values", () => {
  expect(normalizeOptionValue("dry-run", "true")).toBe(true);
  expect(normalizeOptionValue("dry-run", "false")).toBe(false);
});

test("normalizes explicit force values without authorizing false", () => {
  expect(normalizeOptionValue("force", "true")).toBe(true);
  expect(normalizeOptionValue("force", "false")).toBe(false);
});

test.each(["force", "dry-run"])("rejects invalid %s values", (key) => {
  expect(() => normalizeOptionValue(key, "yes")).toThrow(
    `Invalid --${key} value. Use true or false.`,
  );
});

test("preserves other option values", () => {
  expect(normalizeOptionValue("zone-id", "zone")).toBe("zone");
});
