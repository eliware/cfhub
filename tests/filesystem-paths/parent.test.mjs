import parentDirectory from "../../src/filesystem-paths/parent.mjs";

test("returns a file path parent directory", () => {
  expect(parentDirectory("/workspace/cfhub/file.json")).toBe("/workspace/cfhub");
});
