import optionLines from "../../../../../src/help/action/command/options/lines.mjs";

test("lists global help options", () => {
  expect(optionLines("zones", "list")[0]).toContain("--help");
});
