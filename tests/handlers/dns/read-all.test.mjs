import { jest } from "@jest/globals";
import readAllDnsRecords from "../../../src/handlers/dns/read-all.mjs";

test("reads every DNS page before building a plan", async () => {
  const get = jest
    .fn()
    .mockResolvedValueOnce({ result: [{ id: "a" }], result_info: { total_pages: 2 } })
    .mockResolvedValueOnce({ result: [{ id: "b" }] });
  await expect(readAllDnsRecords({ get }, "zone")).resolves.toMatchObject({
    result: [{ id: "a" }, { id: "b" }],
  });
  expect(get).toHaveBeenLastCalledWith("/zones/zone/dns_records?page=2&per_page=100", undefined);
});

test("rejects incomplete pagination metadata", async () => {
  await expect(readAllDnsRecords({ get: async () => ({ result: [] }) }, "zone")).rejects.toThrow(
    "does not support pagination",
  );
});

test("reads the SDK iterator", async () => {
  const list = jest.fn(async function* () {
    yield { id: "a" };
    yield { id: "b" };
  });
  await expect(readAllDnsRecords({ dns: { records: { list } } }, "zone")).resolves.toEqual({
    result: [{ id: "a" }, { id: "b" }],
  });
  expect(list).toHaveBeenCalledWith({ zone_id: "zone" });
});
