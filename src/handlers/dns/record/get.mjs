import requireValue from "../../argument-validation.mjs";
import { displayDnsRecord } from "../read.mjs";
export default async function getDnsRecord({
  cf,
  zoneId,
  id,
  outputJson,
  toJsonOutput,
  printer,
  fail,
}) {
  requireValue(id, "Missing --id", fail);
  const result =
    typeof cf.get === "function"
      ? await cf.get(`/zones/${zoneId}/dns_records/${id}`, undefined)
      : await cf.dns.records.get(id, { zone_id: zoneId });
  return displayDnsRecord(result, { outputJson, toJsonOutput, printer });
}
