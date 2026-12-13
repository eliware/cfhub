import getId from "../../../src/handlers/identifiers/id.mjs";

test("reads the item ID from options", () => {
  expect(getId({ id: "item-1" })).toBe("item-1");
});
