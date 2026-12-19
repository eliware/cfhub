import { jest } from "@jest/globals";
import buildZoneAuditReport from "../../../src/handlers/zone/audit-report.mjs";

test("collects zone, SSL, and DNS data from the generic client", async () => {
  const cf = {
    get: jest
      .fn()
      .mockResolvedValue({ result: [{ id: "record" }], result_info: { total_pages: 1 } }),
  };
  await expect(buildZoneAuditReport(cf, "zone")).resolves.toEqual({
    zone: { result: [{ id: "record" }], result_info: { total_pages: 1 } },
    ssl: { result: [{ id: "record" }], result_info: { total_pages: 1 } },
    dns: [{ id: "record" }],
  });
});

test("includes DNS records from every page", async () => {
  const cf = {
    get: jest.fn((path) => {
      if (!path.includes("dns_records")) return {};
      const page = path.includes("page=2") ? 2 : 1;
      return { result: [{ id: String(page) }], result_info: { total_pages: 2 } };
    }),
  };
  await expect(buildZoneAuditReport(cf, "zone")).resolves.toMatchObject({
    dns: [{ id: "1" }, { id: "2" }],
  });
});
