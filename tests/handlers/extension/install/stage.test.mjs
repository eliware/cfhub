import { jest } from "@jest/globals";
import installStagedExtension from "../../../../src/handlers/extension/install/stage.mjs";

test("copies the staged extension into a reserved destination", () => {
  const fsImpl = { cpSync: jest.fn(), mkdirSync: jest.fn(), rmSync: jest.fn() };
  installStagedExtension({
    source: "/source",
    stagingRoot: "/stage",
    destination: "/dest",
    name: "demo",
    fsImpl,
  });
  expect(fsImpl.mkdirSync).toHaveBeenCalledWith("/dest", { mode: 0o700 });
  expect(fsImpl.cpSync).toHaveBeenCalledTimes(2);
  expect(fsImpl.rmSync).not.toHaveBeenCalled();
});

test("removes the reserved destination if the copy fails", () => {
  const fsImpl = {
    cpSync: jest
      .fn()
      .mockImplementationOnce(() => {})
      .mockImplementationOnce(() => {
        throw Error("copy");
      }),
    mkdirSync: jest.fn(),
    rmSync: jest.fn(),
  };
  expect(() =>
    installStagedExtension({
      source: "/source",
      stagingRoot: "/stage",
      destination: "/dest",
      name: "demo",
      fsImpl,
    }),
  ).toThrow("copy");
  expect(fsImpl.rmSync).toHaveBeenCalledWith("/dest", { recursive: true, force: true });
});
