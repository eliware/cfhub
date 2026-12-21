import { jest } from "@jest/globals";
import handleAuthProfile from "../../../src/handlers/auth/profile.mjs";

test("routes profile actions to their handlers", async () => {
  const data = { active: "work", profiles: { work: { authMethod: "oauth" } } };
  const toJsonOutput = jest.fn();
  const write = jest.fn();
  const base = {
    resource: "oauth",
    opts: { profile: "work" },
    data,
    outputJson: true,
    toJsonOutput,
    printer: { log: jest.fn() },
    fail: jest.fn(),
    write,
  };
  await handleAuthProfile({ ...base, action: "list" });
  expect(toJsonOutput).toHaveBeenCalledTimes(1);
  await handleAuthProfile({ ...base, action: "switch" });
  expect(write).toHaveBeenCalledTimes(1);
});

test("ignores actions outside list, switch, and logout", async () => {
  const fail = jest.fn();
  const log = jest.fn();
  await handleAuthProfile({
    action: "unknown",
    data: { active: null, profiles: {} },
    fail,
    printer: { log },
  });
  expect(fail).not.toHaveBeenCalled();
  expect(log).not.toHaveBeenCalled();
});

test("routes logout with the requested or active profile", async () => {
  const fail = jest.fn();
  const data = { active: "active", profiles: {} };
  await handleAuthProfile({ action: "logout", opts: { profile: "missing" }, data, fail });
  expect(fail).toHaveBeenCalledWith("Unknown profile: missing");
  await handleAuthProfile({ action: "logout", data, fail });
  expect(fail).toHaveBeenCalledWith("Unknown profile: active");
});
