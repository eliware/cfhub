import withPage, { getAllPages } from "../../pagination.mjs";

export default async function readAllDnsRecords(cf, zoneId) {
  if (typeof cf.get !== "function") {
    const records = [];
    for await (const record of cf.dns.records.list({ zone_id: zoneId })) records.push(record);
    return { result: records };
  }
  const path = `/zones/${zoneId}/dns_records`;
  const fetchPage = (page) => cf.get(withPage(path, page), undefined);
  const first = await fetchPage(1);
  return getAllPages(fetchPage, first, { paginate: true });
}
