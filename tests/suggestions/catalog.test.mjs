import commandNames from "../../src/suggestions/catalog.mjs";
test("lists known command groups", () => expect(commandNames.zones).toContain("list"));
