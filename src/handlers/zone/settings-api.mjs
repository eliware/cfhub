export default async function getZoneSetting(cf, zoneId, setting) {
  if (typeof cf.get === "function")
    return cf.get(`/zones/${zoneId}/settings/${setting}`, undefined);
  return cf.zones.settings.get(setting, { zone_id: zoneId });
}

export { default as setZoneSetting } from "./settings-api/set.mjs";
