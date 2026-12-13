export default async function setZoneSetting(cf, zoneId, setting, value) {
  if (typeof cf.patch === "function")
    return cf.patch(`/zones/${zoneId}/settings/${setting}`, { body: { value } });
  if (typeof cf.zones.settings.edit === "function")
    return cf.zones.settings.edit(setting, { zone_id: zoneId, value });
  throw new Error("Cloudflare SDK does not support zone setting updates");
}
