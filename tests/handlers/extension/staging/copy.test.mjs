import path from "node:path";
import { jest } from "@jest/globals";
import copyExtensionToStage from "../../../../src/handlers/extension/staging/copy.mjs";

test("copies an extension into the staging root", () => {
  const fsImpl = { cpSync: jest.fn() };
  expect(
    copyExtensionToStage({ source: "/source", stagingRoot: "/stage", name: "demo", fsImpl }),
  ).toBe(path.join("/stage", "demo"));
  expect(fsImpl.cpSync).toHaveBeenCalledWith("/source", path.join("/stage", "demo"), {
    recursive: true,
  });
});
