import requireAnyValue from "../../../src/handlers/argument-validation/any.mjs";

test("returns the first available value", () => {
  expect(requireAnyValue([null, "value"], "required", () => {})).toBe("value");
});
