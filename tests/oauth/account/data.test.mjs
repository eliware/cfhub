import { jest } from "@jest/globals";
import loadOAuthAccountData from "../../../src/oauth/account/data.mjs";
const enabled = [{ id: "zones" }, { id: "dns" }];

test("stops when a full page repeats without pagination metadata", async () => {
  const result = Array.from({ length: 50 }, (_, index) => ({ id: String(index) }));
  const fetchImpl = jest.fn().mockResolvedValue({ ok: true, json: async () => ({ result }) });
  const data = await loadOAuthAccountData({
    enabled: [{ id: "zones" }],
    accessToken: "token",
    fetchImpl,
  });
  expect(data.zones).toEqual(result);
  expect(data.errors).toEqual(["Cloudflare returned a repeated page without pagination metadata"]);
  expect(fetchImpl).toHaveBeenCalledTimes(2);
});

test.each([
  ["zone with DNS records", [{ id: "zone-1" }], [{ id: "record-1" }], 2],
  ["zone without an ID", [{}], [], 1],
])("loads account data for a %s", async (_label, zoneResult, dnsResult, calls) => {
  const fetchImpl = jest
    .fn()
    .mockResolvedValueOnce({ ok: true, json: async () => ({ result: zoneResult }) })
    .mockResolvedValueOnce({ ok: true, json: async () => ({ result: dnsResult }) });
  const data = await loadOAuthAccountData({ enabled, accessToken: "token", fetchImpl });
  expect(data.zones).toEqual(zoneResult);
  expect(data.dns).toEqual(dnsResult);
  expect(fetchImpl).toHaveBeenCalledTimes(calls);
});

test("skips disabled modules and captures failed requests", async () => {
  const disabledFetch = jest.fn();
  await expect(
    loadOAuthAccountData({ enabled: [], accessToken: "token", fetchImpl: disabledFetch }),
  ).resolves.toEqual({ zones: [], dns: [], errors: [] });
  expect(disabledFetch).not.toHaveBeenCalled();

  const failed = await loadOAuthAccountData({
    enabled: [{ id: "zones" }],
    accessToken: "token",
    fetchImpl: jest.fn().mockRejectedValue(Error("offline")),
  });
  expect(failed).toEqual({ zones: [], dns: [], errors: ["offline"] });
});

test("skips DNS when no DNS module is enabled", async () => {
  const fetchImpl = jest
    .fn()
    .mockResolvedValue({ ok: true, json: async () => ({ result: [{ id: "zone-1" }] }) });
  const data = await loadOAuthAccountData({
    enabled: [{ id: "zones" }],
    accessToken: "token",
    fetchImpl,
  });
  expect(data).toEqual({ zones: [{ id: "zone-1" }], dns: [], errors: [] });
  expect(fetchImpl).toHaveBeenCalledTimes(1);
});

test("uses empty data when the API rejects a response or omits its result", async () => {
  const unavailable = await loadOAuthAccountData({
    enabled: [{ id: "zones" }],
    accessToken: "token",
    fetchImpl: jest.fn().mockResolvedValue({ ok: false }),
  });
  expect(unavailable.zones).toEqual([]);

  const empty = await loadOAuthAccountData({
    enabled: [{ id: "zones" }],
    accessToken: "token",
    fetchImpl: jest.fn().mockResolvedValue({ ok: true, json: async () => ({}) }),
  });
  expect(empty.zones).toEqual([]);
});

test("uses an empty DNS list when the DNS response has no result", async () => {
  const fetchImpl = jest
    .fn()
    .mockResolvedValueOnce({ ok: true, json: async () => ({ result: [{ id: "zone-1" }] }) })
    .mockResolvedValueOnce({ ok: true, json: async () => ({}) });
  await expect(
    loadOAuthAccountData({ enabled, accessToken: "token", fetchImpl }),
  ).resolves.toMatchObject({ zones: [{ id: "zone-1" }], dns: [] });
});

test("loads every zone page and DNS records for every zone", async () => {
  const zones = Array.from({ length: 50 }, (_, index) => ({ id: `zone-${index}` }));
  const fetchImpl = jest.fn(async (url) => {
    let result = [];
    if (url.endsWith("zones?per_page=50&page=1")) result = zones;
    else if (url.endsWith("zones?per_page=50&page=2")) result = [{ id: "zone-last" }];
    else if (url.includes("zone-0/dns_records")) result = [{ id: "dns-1" }];
    else if (url.includes("zone-last/dns_records")) result = [{ id: "dns-2" }];
    return { ok: true, json: async () => ({ result }) };
  });
  const data = await loadOAuthAccountData({ enabled, accessToken: "token", fetchImpl });
  expect(data.zones).toHaveLength(51);
  expect(data.dns).toEqual([{ id: "dns-1" }, { id: "dns-2" }]);
  expect(fetchImpl).toHaveBeenCalledWith(
    "https://api.cloudflare.com/client/v4/zones?per_page=50&page=2",
    expect.any(Object),
  );
  expect(fetchImpl).toHaveBeenCalledWith(
    "https://api.cloudflare.com/client/v4/zones/zone-last/dns_records?per_page=50&page=1",
    expect.any(Object),
  );
});

test("uses page metadata when an intermediate page contains fewer than 50 results", async () => {
  const pages = [
    { result: [{ id: "first" }], result_info: { total_pages: 3 } },
    { result: [{ id: "middle" }], result_info: { total_pages: 3 } },
    { result: [], result_info: { total_pages: 3 } },
  ];

  const fetchImpl = jest.fn().mockImplementation(async () => ({
    ok: true,
    json: async () => pages.shift(),
  }));
  await expect(
    loadOAuthAccountData({ enabled: [{ id: "zones" }], accessToken: "token", fetchImpl }),
  ).resolves.toMatchObject({ zones: [{ id: "first" }, { id: "middle" }] });
  expect(fetchImpl).toHaveBeenCalledTimes(3);
});

test("requests DNS data for independent zones in parallel", async () => {
  const pending = [];
  let resolveRequests;
  const requestsReady = new Promise((resolve) => {
    resolveRequests = resolve;
  });
  const fetchImpl = jest.fn((url) => {
    if (url.includes("/zones?"))
      return Promise.resolve({
        ok: true,
        json: async () => ({ result: [{ id: "one" }, { id: "two" }] }),
      });
    return new Promise((resolve) => {
      pending.push(resolve);
      if (pending.length === 2) resolveRequests();
    });
  });
  const loading = loadOAuthAccountData({ enabled, accessToken: "token", fetchImpl });
  await requestsReady;
  expect(pending).toHaveLength(2);
  for (const resolve of pending) resolve({ ok: true, json: async () => ({ result: [] }) });
  await expect(loading).resolves.toMatchObject({ zones: [{ id: "one" }, { id: "two" }], dns: [] });
});

test("limits concurrent DNS requests to five zones", async () => {
  const zones = Array.from({ length: 7 }, (_, index) => ({ id: `zone-${index}` }));
  let active = 0;
  let maximum = 0;
  let dnsRequests = 0;
  const pendingBatches = new Map();
  const fetchImpl = jest.fn(async (url) => {
    if (url.includes("/zones?")) return { ok: true, json: async () => ({ result: zones }) };
    active += 1;
    maximum = Math.max(maximum, active);
    const requestIndex = dnsRequests++;
    const batchIndex = Math.floor(requestIndex / 5);
    const expectedBatchSize = Math.min(5, zones.length - batchIndex * 5);
    return new Promise((resolve) => {
      const batch = pendingBatches.get(batchIndex) || [];
      batch.push(() => {
        active -= 1;
        resolve({ ok: true, json: async () => ({ result: [] }) });
      });
      pendingBatches.set(batchIndex, batch);
      if (batch.length === expectedBatchSize) {
        batch.forEach((complete) => complete());
        pendingBatches.delete(batchIndex);
      }
    });
  });
  await loadOAuthAccountData({ enabled, accessToken: "token", fetchImpl });
  expect(maximum).toBe(5);
});
