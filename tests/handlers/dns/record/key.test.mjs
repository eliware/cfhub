import dnsRecordKey from "../../../../src/handlers/dns/record/key.mjs";

test("compares priority and structured DNS data without depending on field order", () => {
  const record = { type: "MX", name: "example.test", priority: 10 };
  expect(dnsRecordKey(record)).not.toBe(dnsRecordKey({ ...record, priority: 20 }));
  const first = { ...record, data: { b: [2, { y: 1, x: 2 }], a: 1 } };
  const reordered = { ...record, data: { a: 1, b: [2, { x: 2, y: 1 }] } };
  expect(dnsRecordKey(first)).toBe(dnsRecordKey(reordered));
  expect(dnsRecordKey(first)).not.toBe(dnsRecordKey({ ...first, data: { a: 2 } }));
});
