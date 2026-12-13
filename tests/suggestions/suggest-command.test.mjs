import suggestCommand from "../../src/suggestions/suggest-command.mjs";
test("suggests a close command", () => expect(suggestCommand("zones", "lis")).toBe("list"));
