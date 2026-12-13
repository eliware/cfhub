import normalizeOptionValue from "../../../src/args/option-value/normalize.mjs";

test("normalizes explicit dry-run values", () => {
  expect(normalizeOptionValue("dry-run", "true")).toBe(true);
});
