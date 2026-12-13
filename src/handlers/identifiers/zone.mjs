export default function getZoneId(opts, env = process.env) {
  return opts["zone-id"] || env.CLOUDFLARE_ZONE_ID;
}
