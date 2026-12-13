import readManifest from "../../src/extensions/read-manifest.mjs";
test("reads and validates an extension manifest", () => {
  const fsImpl = {
    readFileSync: () => JSON.stringify({ name: "demo", version: "1", commands: {} }),
  };
  expect(readManifest("root", "demo", fsImpl).name).toBe("demo");
});
