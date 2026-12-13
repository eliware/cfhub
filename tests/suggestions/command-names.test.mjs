import commandNamesFor from "../../src/suggestions/command-names.mjs";

test("returns the known actions for a command resource", () => {
  expect(commandNamesFor("lists")).toContain("create");
});
