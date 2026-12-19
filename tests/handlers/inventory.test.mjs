import { jest } from "@jest/globals";
import handleInventory from "../../src/handlers/inventory.mjs";
test("inventory export combines account zones, DNS, and SSL", async () => {
  const toJsonOutput = jest.fn();
  const ctx = {
    cf: {
      zones: {
        list: jest
          .fn()
          .mockResolvedValue({ result: [{ id: "z1", name: "example.com", status: "active" }] }),
      },
      dns: { records: { list: jest.fn().mockResolvedValue({ result: [{ name: "www" }] }) } },
      get: jest.fn((path) =>
        path.startsWith("/zones?")
          ? {
              result: [{ id: "z1", name: "example.com", status: "active" }],
              result_info: { total_pages: 1 },
            }
          : path.includes("dns_records")
            ? { result: [{ name: "www" }], result_info: { total_pages: 1 } }
            : { value: "full" },
      ),
    },
    action: "export",
    opts: { "account-id": "a1" },
    outputJson: true,
    toJsonOutput,
    printer: { log: jest.fn() },
    fail: jest.fn(),
  };
  await handleInventory(ctx);
  expect(ctx.toJsonOutput).toHaveBeenCalledWith({
    accountId: "a1",
    zones: [
      {
        id: "z1",
        name: "example.com",
        status: "active",
        records: [{ name: "www" }],
        ssl: { value: "full" },
      },
    ],
  });
  const text = { ...ctx, outputJson: false, printer: { log: jest.fn() } };
  await handleInventory(text);
  expect(text.printer.log).toHaveBeenCalledWith(expect.stringContaining("example.com"));
  const empty = {
    ...ctx,
    outputJson: true,
    toJsonOutput: jest.fn(),
    cf: {
      ...ctx.cf,
      get: jest.fn((path) =>
        path.startsWith("/zones?") ? { result: [], result_info: { total_pages: 1 } } : {},
      ),
      zones: { list: jest.fn().mockResolvedValue({}) },
    },
  };
  await handleInventory(empty);
  expect(empty.toJsonOutput).toHaveBeenCalledWith({ accountId: "a1", zones: [] });
  const unknown = { ...ctx, action: "list" };
  await handleInventory(unknown);
  expect(unknown.fail).toHaveBeenCalledWith("Unknown inventory action: list");
  const scalar = {
    ...ctx,
    outputJson: true,
    toJsonOutput: jest.fn(),
    cf: {
      ...ctx.cf,
      get: jest.fn((path) =>
        path.startsWith("/zones?")
          ? { result: [{ id: "z1", name: "example.com" }], result_info: { total_pages: 1 } }
          : {},
      ),
      zones: { list: jest.fn().mockResolvedValue({ result: [{ id: "z1", name: "example.com" }] }) },
      dns: { records: { list: jest.fn().mockResolvedValue({}) } },
    },
  };
  await expect(handleInventory(scalar)).rejects.toThrow("does not support pagination");
});

test("inventory export uses generic zone and DNS clients", async () => {
  const toJsonOutput = jest.fn();
  const cf = {
    dns: { records: { list: jest.fn().mockResolvedValue({}) } },
    zones: {
      list: jest.fn().mockResolvedValue({ result: [{ id: "z2", name: "site.test" }] }),
      settings: { get: jest.fn().mockResolvedValue({ value: "ssl" }) },
    },
  };
  await handleInventory({
    cf,
    action: "export",
    opts: { "account-id": "account-2" },
    outputJson: true,
    toJsonOutput,
    printer: { log: jest.fn() },
    fail: jest.fn(),
  });
  expect(cf.zones.list).toHaveBeenCalledWith({ account: { id: "account-2" } });
  expect(cf.dns.records.list).toHaveBeenCalledWith({ zone_id: "z2" });
  expect(toJsonOutput).toHaveBeenCalledWith({
    accountId: "account-2",
    zones: [{ id: "z2", name: "site.test", status: undefined, records: [], ssl: { value: "ssl" } }],
  });
});

test("handles an empty SDK zone response", async () => {
  const toJsonOutput = jest.fn();
  await handleInventory({
    cf: { zones: { list: jest.fn().mockResolvedValue({}) } },
    action: "export",
    opts: { "account-id": "account" },
    outputJson: true,
    toJsonOutput,
    fail: jest.fn(),
  });
  expect(toJsonOutput).toHaveBeenCalledWith({ accountId: "account", zones: [] });
});
