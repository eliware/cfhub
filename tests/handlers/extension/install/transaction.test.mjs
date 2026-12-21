import { jest } from "@jest/globals";
import installExtensionTransaction from "../../../../src/handlers/extension/install/transaction.mjs";

test("copies an extension to staging and moves it into place", () => {
  const fsImpl = {
    mkdtempSync: jest.fn(() => "/extensions/.stage"),
    cpSync: jest.fn(),
    mkdirSync: jest.fn(),
    rmSync: jest.fn(),
  };
  expect(
    installExtensionTransaction({
      source: "/source",
      destination: "/extensions/demo",
      root: "/extensions",
      name: "demo",
      fsImpl,
    }),
  ).toEqual([]);
  expect(fsImpl.cpSync).toHaveBeenCalledWith("/source", expect.stringContaining("demo"), {
    recursive: true,
  });
  expect(fsImpl.cpSync).toHaveBeenCalledWith(expect.stringContaining("demo"), "/extensions/demo", {
    recursive: true,
    force: false,
    errorOnExist: true,
  });
  expect(fsImpl.mkdirSync).toHaveBeenCalledWith("/extensions/demo", { mode: 0o700 });
  expect(fsImpl.rmSync).toHaveBeenCalledWith("/extensions/.stage", {
    recursive: true,
    force: true,
  });
});

test("cleans staging after a copy failure and leaves the destination untouched", () => {
  const copyError = new Error("copy failed");
  const fsImpl = {
    mkdtempSync: jest.fn(() => "/extensions/.stage"),
    cpSync: jest.fn(() => {
      throw copyError;
    }),
    mkdirSync: jest.fn(),
    rmSync: jest.fn(),
  };
  expect(() =>
    installExtensionTransaction({
      source: "/source",
      destination: "/extensions/demo",
      root: "/extensions",
      name: "demo",
      fsImpl,
    }),
  ).toThrow(copyError);
  expect(fsImpl.mkdirSync).not.toHaveBeenCalled();
  expect(fsImpl.rmSync).toHaveBeenCalledWith("/extensions/.stage", {
    recursive: true,
    force: true,
  });
});

test("preserves an existing destination when reservation fails", () => {
  const fsImpl = {
    mkdtempSync: () => "/extensions/.stage",
    cpSync: jest.fn(),
    mkdirSync: () => {
      throw new Error("destination exists");
    },
    rmSync: jest.fn(),
  };
  expect(() =>
    installExtensionTransaction({
      source: "/source",
      destination: "/extensions/demo",
      root: "/extensions",
      name: "demo",
      fsImpl,
    }),
  ).toThrow("destination exists");
  expect(fsImpl.rmSync).toHaveBeenCalledTimes(1);
  expect(fsImpl.rmSync).toHaveBeenCalledWith("/extensions/.stage", expect.any(Object));
});

test("preserves the destination for inspection when the final copy fails", () => {
  const fsImpl = {
    mkdtempSync: () => "/extensions/.stage",
    cpSync: jest
      .fn()
      .mockImplementationOnce(() => {})
      .mockImplementationOnce(() => {
        throw new Error("copy failed");
      }),
    mkdirSync: jest.fn(),
    rmSync: jest.fn(),
  };
  expect(() =>
    installExtensionTransaction({
      source: "/source",
      destination: "/extensions/demo",
      root: "/extensions",
      name: "demo",
      fsImpl,
    }),
  ).toThrow("copy failed");
  expect(fsImpl.rmSync).toHaveBeenCalledTimes(1);
  expect(fsImpl.rmSync).toHaveBeenCalledWith("/extensions/.stage", {
    recursive: true,
    force: true,
  });
});
