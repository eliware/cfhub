import { jest } from "@jest/globals";
import displayDnsRecord from "../../../../src/handlers/dns/read/record.mjs";

test("writes a DNS record in text output mode", () => {
  const log = jest.fn();
  const record = { id: "record-1" };
  displayDnsRecord(record, { outputJson: false, toJsonOutput: jest.fn(), printer: { log } });
  expect(log).toHaveBeenCalledWith(JSON.stringify(record, null, 2));
});
