import loadCommand from "../../src/extensions/load-command.mjs";
test("returns null for a missing command", async () =>
  await expect(loadCommand({ name: "demo", commands: {} }, "missing")).resolves.toBeNull());

test("rejects an absent extension directory before importing", async () => {
  await expect(
    loadCommand({ name: "missing", commands: { run: "run.mjs" } }, "run", "nonexistent-home"),
  ).rejects.toThrow("Unsafe extension command path");
});
