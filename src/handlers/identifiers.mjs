export default function getAccountId(opts, env = process.env) {
  return opts["account-id"] || env.CLOUDFLARE_ACCOUNT_ID;
}

export { default as getZoneId } from "./identifiers/zone.mjs";
export { default as getId } from "./identifiers/id.mjs";
