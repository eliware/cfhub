import loadCommand from "../../src/extensions/load-command.mjs";
test("returns null for a missing command", async () =>
  await expect(loadCommand({ name: "demo", commands: {} }, "missing")).resolves.toBeNull());
