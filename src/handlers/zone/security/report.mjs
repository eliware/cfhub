import buildZoneSecurityBaseline from "./baseline.mjs";
export default async function buildZoneSecurityReport(cf, zoneId) {
  const result = await cf.get(`/zones/${zoneId}/settings`);
  return buildZoneSecurityBaseline(zoneId, result);
}
