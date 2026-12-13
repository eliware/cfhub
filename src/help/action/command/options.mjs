import { localResources, resourceScopes } from "./catalog.mjs";

export default function requiredOptions(resource, action) {
  const result = [];
  const owner = resourceScopes[resource];
  if (owner === "zone" && !(resource === "zones" && ["list", "create"].includes(action)))
    result.push("--zone-id <zone_id>");
  if (owner === "account") result.push("--account-id <account_id>");
  if (owner === "either") result.push("(--zone-id <zone_id> | --account-id <account_id>)");
  if (resource === "zones" && action === "list") result.push("[--account-id <account_id>]");
  if (resource === "zone-settings") result.push("--setting <name>");
  if (resource === "ssl" && ["get", "set"].includes(action)) result.push("[--setting <name>]");
  if (resource === "list-items") result.push("--id <list_id>");
  if (["get", "update", "delete"].includes(action) && !localResources.has(resource)) {
    if (!new Set(["zones", "api"]).has(resource)) result.push("--id <id>");
  }
  if (["create", "update", "set", "diff", "apply"].includes(action))
    result.push("--data <json> | --file <path>");
  if (resource === "list-items" && action === "delete") result.push('--data {"ids":[<id>]}');
  if (resource === "cache" && action === "purge")
    result.push("--data <selector_json> | --file <path>");
  if (resource === "api") result.push("[--method <method>] [--data <json> | --file <path>]");
  if (resource === "zones" && action === "create") result.push("--data <json> | --file <path>");
  return [...new Set(result)].join(" ");
}

export { default as optionLines } from "./options/lines.mjs";
