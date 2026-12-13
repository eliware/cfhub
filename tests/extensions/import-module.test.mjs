import importModule from "../../src/extensions/import-module.mjs";
test("imports an extension module", async () =>
  await expect(importModule("data:text/javascript,export default 42")).resolves.toMatchObject({
    default: 42,
  }));
